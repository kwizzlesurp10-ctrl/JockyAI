// Printify per-generation production render.
//
// Printify's public API has no "render an image" endpoint; mockups are only
// regenerated when a product's image changes. So we keep ONE reusable render
// product (a valid blueprint-406 boxer-briefs product) and, per generation:
//   1. upload the hosted image by URL -> Printify image id (deduped by content)
//   2. PUT that product updating its print_areas to the new image id
//      (a product update regenerates its mockups)
//   3. read back mockup-selection and return the front render URL
// Best-effort: any failure returns null so pattern generation never breaks.

export type PrintifyRender = {
  front: string | null;
  back: string | null;
  personFront: string | null;
  personBack: string | null;
};

export async function getPrintifyRenderUrl(imageUrl: string): Promise<PrintifyRender | null> {
  const token = process.env.PRINTIFY_API_TOKEN;
  const shopId = process.env.PRINTIFY_SHOP_ID;
  const renderProductId = process.env.PRINTIFY_RENDER_PRODUCT_ID;
  if (!token || !shopId || !renderProductId) {
    // Render scaffolding not configured -> fall back to the SVG mockup.
    return null;
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
  const base = `https://api.printify.com/v1/shops/${shopId}`;
  const uploadBase = `https://api.printify.com/v1`;

  try {
    // 1. Upload the image by URL. (Endpoint is /v1/uploads/images.json — NOT shop-scoped.)
    const up = await fetch(`${uploadBase}/uploads/images.json`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        file_name: `jocky-${Date.now()}.png`,
        url: imageUrl,
      }),
    });
    if (!up.ok) return null;
    const upJson = (await up.json()) as { id?: string };
    const imageId = upJson?.id;
    if (!imageId) return null;

    // 2. Load the product so we preserve its exact (accepted) variant objects.
    const get = await fetch(`${base}/products/${renderProductId}.json`, { headers });
    if (!get.ok) return null;
    const product = (await get.json()) as any;

    // Swap the image id in every print-area placeholder, keep everything else.
    const areas = (product.print_areas ?? []).map((area: any) => ({
      ...area,
      placeholders: (area.placeholders ?? []).map((ph: any) => ({
        ...ph,
        images: (ph.images ?? []).map((img: any) => ({ ...img, id: imageId })),
      })),
    }));

    const put = await fetch(`${base}/products/${renderProductId}.json`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        title: product.title || 'Jocky AI render',
        description: 'auto render',
        blueprint_id: product.blueprint_id,
        print_provider_id: product.print_provider_id,
        variants: (product.variants ?? []).map((v: any) => ({ id: v.id, price: v.price, sku: v.sku })),
        print_areas: areas,
      }),
    });
    if (!put.ok) return null;

    // 3. Read mockups; return front, back, and model-worn (person) renders.
    //    The person shots are the closest thing to a photorealistic "finished
    //    product" Printify produces from the actual pattern.
    const mk = await fetch(`${base}/products/${renderProductId}/mockup-selection.json`, { headers });
    if (!mk.ok) return null;
    const mockups = (await mk.json()) as any[];
    const byLabel = (label: string) =>
      mockups.find((m) => typeof m.src === 'string' && m.src.includes(`camera_label=${label}`))?.src || null;
    const front = byLabel('front');
    const back = byLabel('back');
    const personFront = byLabel('person-front');
    const personBack = byLabel('person-back');
    return {
      front: front || mockups[0]?.src || null,
      back,
      personFront,
      personBack,
    };
  } catch (err) {
    console.error('Printify render failed:', err);
    return null;
  }
}

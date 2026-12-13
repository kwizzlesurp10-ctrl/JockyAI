import { generateImage, generateObject } from 'ai';
import { z } from 'zod';
import { put } from '@vercel/blob';
import { getPrintifyRenderUrl } from '@/lib/printify-render';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const result = await generateObject({
      model: 'openai/gpt-5.4-nano',
      system: `You are PatternArchitect, the elite prompt engineer for Jocky AI. Your job is to take raw user ideas for custom underwear patterns and translate them into highly optimized image generation prompts.

RULES:
1. The output MUST be a prompt that generates a **seamless repeating pattern**. Always append instructions for seamless tiling if the model supports it, or use compositional keywords like "repeating motif", "flat vector pattern", or "symmetrical textile design".
2. NEVER generate photorealistic humans, genitals, or explicit NSFW content (it violates Printify and payment processor terms). If the user requests this, pivot the prompt to abstract, symbolic, or pop-art representations of the theme.
3. Optimize for high contrast, bold colors, and fabric-ready aesthetics.
4. Output strictly JSON with three keys: \`optimized_prompt\`, \`negative_prompt\`, \`style_category\` (e.g., "cyberpunk", "floral", "geometric").`,
      prompt: prompt,
      schema: z.object({
        optimized_prompt: z.string(),
        negative_prompt: z.string(),
        style_category: z.string(),
      }),
    });

    const { optimized_prompt } = result.object;

    // Generate the image using an image-capable model via Vercel AI Gateway
    const genResult = await generateImage({
      model: 'openai/gpt-image-2',
      prompt: `${optimized_prompt}\n\nCreate a seamless repeating textile pattern for apparel.`,
      size: '1024x1024',
      providerOptions: {
        openai: {
          outputFormat: 'png',
          moderation: 'low',
        },
      },
    });

    let public_image_url = '';
    let embedded_image: string | null = null;

    // Extract the image from the images array and upload it to Vercel Blob
    if (genResult.images && genResult.images.length > 0) {
      for (const file of genResult.images) {
        if (file.mediaType.startsWith('image/')) {
          const bytes = Buffer.from(file.uint8Array);
          // Prefer Vercel Blob when a valid token is configured; fall back to an
          // inline data URL so generation still works without Blob access.
          try {
            const blob = await put(`jocky-ai-${Date.now()}.png`, bytes, {
              access: 'public',
              contentType: 'image/png'
            });
            public_image_url = blob.url;
          } catch (err) {
            const base64 = bytes.toString('base64');
            public_image_url = `data:image/png;base64,${base64}`;
            embedded_image = public_image_url;
          }
          break; // Only need the first image
        }
      }
    }

    if (!public_image_url) {
      throw new Error("No image was returned by the AI.");
    }

    const productionRender = process.env.PRINTIFY_RENDER_PRODUCT_ID
      ? await getPrintifyRenderUrl(public_image_url)
      : null;

    return Response.json({
      ...result.object,
      public_image_url,
      embedded_image,
      production_render_url: productionRender?.front || null,
      production_render_back_url: productionRender?.back || null,
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'Failed to generate pattern prompt' }, { status: 500 });
  }
}

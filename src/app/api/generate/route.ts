import { fal } from "@fal-ai/client";

type FluxImage = {
  url: string;
  width: number;
  height: number;
  content_type: string;
}

type FluxResponse = {
  images: FluxImage[];
  timings: Record<string, any>;
  seed: number;
  has_nsfw_concepts: boolean[];
  prompt: string;
}

fal.config({
  credentials: process.env.FAL_KEY,
});

export async function POST(req: Request) {
  const { prompt } = await req.json();
  
  try {
    const results = await Promise.all([1, 2, 3, 4].map(() => 
      fal.subscribe("fal-ai/fast-sdxl", {
        input: {
          prompt,
          image_size: "square_hd",
          num_inference_steps: 25,
          guidance_scale: 7.5
        },
        logs: true,
        onQueueUpdate: (update) => {
          if (update.status === "IN_PROGRESS") {
            console.log(update.logs.map((log) => log.message));
          }
        },
      })
    ));

    // Extract image URLs from the results
    const imageUrls = results.map(result => {
      const response = result.data as FluxResponse;
      if (!response.images?.[0]?.url) {
        throw new Error("No image URL in response");
      }
      return response.images[0].url;
    });

    return Response.json({ images: imageUrls });
    
  } catch (error) {
    console.error("Image generation failed:", error);
    return Response.json({ 
      error: "Image generation failed" 
    }, { status: 500 });
  }
} 
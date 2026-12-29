# AI Image Generator

> **Credit:** this is built on [ansh/template-2](https://github.com/ansh/template-2) by Ansh Nanda. 27 of the first 28 commits here are Ansh's work, and so is the foundation of the app. My part is one commit: the image generation route, the page that shows the images, and this README. The template has no license file here, so ask its author before reusing that code.

A modern, user-friendly application that generates AI-powered images using FAL.ai's powerful image generation models. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Real-time Image Generation**: Generate four unique images simultaneously from a text description
- **Modern UI/UX**: 
  - Clean, responsive interface
  - Loading states with animations
  - Hover effects and smooth transitions
  - Circular image display with elegant borders
- **Image Management**:
  - One-click copy of image URL with success animation
  - Direct image download functionality
  - Floating action buttons that appear on hover

## Tech Stack

- **Frontend**:
  - Next.js 14 (App Router)
  - TypeScript for type safety
  - Tailwind CSS for styling
  - Lucide React for icons
  - React Hooks for state management

- **Backend**:
  - Next.js API Routes
  - FAL.ai SDK for image generation
  - Environment variables for secure API key management

## Code Structure

### Frontend (`src/app/page.tsx`)

The main component includes:

1. **State Management**:
```typescript
const [prompt, setPrompt] = useState("");              // User input
const [images, setImages] = useState<string[]>([]);    // Generated images
const [loading, setLoading] = useState(false);         // Loading state
const [copiedIndex, setCopiedIndex] = useState<number | null>(null); // Copy feedback
```

2. **Core Functions**:
- `handleSubmit`: Processes form submission and calls the API
- `handleCopy`: Copies image URL with visual feedback
- `handleDownload`: Downloads the image to user's device

3. **UI Components**:
- Top navigation bar
- Input form with generate button
- Image grid with placeholder states
- Action buttons for each image

### Backend (`src/app/api/generate/route.ts`)

The API route handles:

1. **Configuration**:
```typescript
fal.config({
  credentials: process.env.FAL_KEY,
});
```

2. **Type Definitions**:
```typescript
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
```

3. **Image Generation**:
- Processes POST requests with prompt text
- Generates 4 images simultaneously using Promise.all
- Uses FAL.ai's fast-sdxl model
- Includes progress logging and error handling

## API Configuration

The image generation uses the following parameters:
```typescript
{
  prompt,                    // User's text description
  image_size: "square_hd",  // High-definition square output
  num_inference_steps: 25,   // Balance between quality and speed
  guidance_scale: 7.5       // Controls creativity vs prompt adherence
}
```

## UI/UX Features

1. **Input Field**:
- Purple-tinted design
- Placeholder text for user guidance
- Disabled state during generation
- Focus states with ring effect

2. **Image Display**:
- Circular format with responsive sizing
- Grid layout (2x2)
- Hover effects with border color change
- Loading state with pulse animation

3. **Action Buttons**:
- Appear on image hover
- White background with shadow
- Scale animation on hover
- Success state for copy action

## Error Handling

The application includes comprehensive error handling:
- API errors with user-friendly messages
- Loading states to prevent multiple submissions
- Fallback UI for failed image generation
- Copy and download error catching

## Environment Setup

Required environment variables in `.env.local`:
```env
FAL_KEY=your_fal_ai_api_key
NEXT_PUBLIC_FAL_ENV=production
```

## Next.js Configuration

The `next.config.mjs` includes:
- Remote pattern for fal.media domain
- Image optimization settings
- Security headers

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` with your FAL.ai API key

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

1. Enter a descriptive prompt in the input field
2. Click "Generate" or press Enter
3. Wait for the images to generate
4. Hover over any image to reveal action buttons
5. Click the copy icon to copy the image URL
6. Click the download icon to save the image

## Limitations

- Requires valid FAL.ai API key with sufficient credits
- Generates fixed size square images
- Limited to 4 images per generation
- Image URLs are temporary and may expire

## Future Enhancements

Potential improvements:
- Custom image size options
- Style presets
- Image history
- Sharing capabilities
- Advanced generation parameters
- Gallery view
- User accounts
- Favorite/Save functionality

Image generation page and route by Abdoul Kader Camara, on a template by Ansh Nanda

"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, Copy, Check } from "lucide-react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setImages(data.images);
    } catch (error) {
      console.error("Failed to generate images:", error);
      alert("Failed to generate images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (imageUrl: string, index: number) => {
    try {
      await navigator.clipboard.writeText(imageUrl);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleDownload = async (imageUrl: string, index: number) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `generated-image-${index + 1}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Failed to download:", err);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-gray-200 to-gray-300 p-4 shadow-md">
        <h1 className="text-2xl font-semibold text-gray-700">AI Image Generator</h1>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mb-12">
          <div className="relative">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe an image here"
              disabled={loading}
              className="w-full p-4 rounded-lg border-2 border-purple-300 bg-purple-50 
                       text-gray-700 text-lg placeholder-purple-400 focus:outline-none 
                       focus:border-purple-400 focus:ring-2 focus:ring-purple-200 
                       transition-all duration-200 pr-32"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 
                       bg-purple-600 text-white rounded-md hover:bg-purple-700 
                       transition-colors disabled:bg-purple-400"
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>
        </form>

        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-8">
          {loading
            ? Array(4).fill(0).map((_, index) => (
                <div
                  key={`loading-${index}`}
                  className="aspect-[1/1] rounded-full border-2 border-gray-200 
                           bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <div className="text-gray-400 animate-pulse">Generating...</div>
                </div>
              ))
            : images.length > 0
            ? images.map((imageUrl, index) => (
                <div
                  key={`${imageUrl}-${index}`}
                  className="aspect-[1/1] rounded-full border-2 border-purple-200 
                           bg-gray-100 overflow-hidden relative group hover:border-purple-400 
                           transition-all duration-200"
                >
                  <Image
                    src={imageUrl}
                    alt={`Generated image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                  {/* Action buttons */}
                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleCopy(imageUrl, index)}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 
                               transition-all duration-200 transform hover:scale-110"
                      title="Copy image URL"
                    >
                      {copiedIndex === index ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDownload(imageUrl, index)}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 
                               transition-all duration-200 transform hover:scale-110"
                      title="Download image"
                    >
                      <Download className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              ))
            : Array(4).fill(0).map((_, index) => (
                <div
                  key={`placeholder-${index}`}
                  className="aspect-[1/1] rounded-full border-2 border-gray-200 
                           bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <div className="text-gray-400">Image {index + 1}</div>
                </div>
              ))}
        </div>
      </div>
    </main>
  );
}

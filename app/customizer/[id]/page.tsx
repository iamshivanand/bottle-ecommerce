'use client';

import dynamic from 'next/dynamic';
import { useDesignStore } from '@/lib/store';
import { useState } from 'react';

const BottleViewer = dynamic(() => import('@/components/BottleViewer'), {
  ssr: false,
  loading: () => <div className="w-full h-[600px] bg-gray-900 rounded-lg animate-pulse" />
});

export default function CustomizerPage() {
  const { baseColor, setBaseColor, setTextureUrl } = useDesignStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const colors = [
    '#ffffff', '#000000', '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'
  ];

  const handleAiGenerate = async () => {
    const promptInput = document.getElementById('ai-prompt') as HTMLInputElement;
    const prompt = promptInput?.value;
    
    if (!prompt) return;

    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.url) {
        setTextureUrl(data.url);
      }
    } catch (error) {
      console.error('Failed to generate:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* 3D Viewer */}
      <div className="lg:col-span-2">
        <BottleViewer />
      </div>

      {/* Customization Panel */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-4">Customize Your Bottle</h2>
        </div>

        {/* Color Picker */}
        <div>
          <h3 className="font-semibold mb-3">Base Color</h3>
          <div className="flex gap-2 flex-wrap">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setBaseColor(color)}
                className={`w-12 h-12 rounded-lg border-2 transition ${
                  baseColor === color ? 'border-cyan-500 scale-110' : 'border-gray-700'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Upload Image */}
        <div>
          <h3 className="font-semibold mb-3">Upload Design</h3>
          <label className="block">
            <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-cyan-500 transition cursor-pointer">
              <div className="text-4xl mb-2">📁</div>
              <p className="text-gray-400">Click to upload image</p>
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const url = URL.createObjectURL(file);
                    setTextureUrl(url);
                  }
                }}
              />
            </div>
          </label>
        </div>

        {/* Templates */}
        <div>
          <h3 className="font-semibold mb-3">Templates</h3>
          <div className="grid grid-cols-2 gap-2">
            {['Gradient', 'Geometric', 'Floral', 'Abstract'].map((template) => (
              <button
                key={template}
                className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
              >
                {template}
              </button>
            ))}
          </div>
        </div>

        {/* AI Generate */}
        <div>
          <h3 className="font-semibold mb-3">AI Generate</h3>
          <input
            id="ai-prompt"
            type="text"
            placeholder="Describe your design..."
            className="w-full px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:border-cyan-500 outline-none mb-2"
          />
          <button 
            onClick={handleAiGenerate}
            disabled={isGenerating}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating...' : 'Generate with AI'}
          </button>
        </div>

        {/* Save & Add to Cart */}
        <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-lg hover:scale-105 transition-transform">
          Add to Cart - $29.99
        </button>
      </div>
    </div>
  );
}


import React from 'react';

interface GenerationConfigProps {
    slideCount: number;
    setSlideCount: (count: number) => void;
    imagePrompt: string;
    setImagePrompt: (prompt: string) => void;
}

const slideOptions = [
    { label: 'Short', value: 5, description: '~5 slides' },
    { label: 'Medium', value: 10, description: '~10 slides' },
    { label: 'Long', value: 15, description: '~15 slides' }
]

export const GenerationConfig: React.FC<GenerationConfigProps> = ({
    slideCount,
    setSlideCount,
    imagePrompt,
    setImagePrompt
}) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-6 text-left">
        {/* Slide Count Selector */}
        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
                Presentation Length
            </label>
            <div className="grid grid-cols-3 gap-3">
                {slideOptions.map(option => (
                    <button
                        key={option.value}
                        onClick={() => setSlideCount(option.value)}
                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 ${
                            slideCount === option.value
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                    >
                        {option.label}
                        <span className="hidden sm:inline"> ({option.description})</span>
                    </button>
                ))}
            </div>
        </div>

        {/* Image Prompt Input */}
        <div>
            <label htmlFor="image-prompt" className="block text-sm font-medium text-slate-300 mb-2">
                Visual Style (Optional)
            </label>
            <input
                type="text"
                id="image-prompt"
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                placeholder="e.g., 'professional business icons', 'vibrant abstract art'"
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-2 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            />
             <p className="mt-2 text-xs text-slate-500">
                Describe the style of images you'd like suggested for your slides.
            </p>
        </div>
    </div>
  )
}


import React from 'react';
import type { Slide } from '../types';
import { ImageIcon } from './Icons';

interface SlidePreviewProps {
  slide: Slide;
  number: number;
}

export const SlidePreview: React.FC<SlidePreviewProps> = ({ slide, number }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-lg p-6 flex flex-col h-full transform hover:scale-105 hover:border-indigo-500 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-indigo-400 flex-1 pr-4">{slide.title}</h3>
        <span className="text-sm font-mono bg-slate-700 text-slate-300 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">{number}</span>
      </div>
      <ul className="space-y-2 list-disc list-inside text-slate-300 flex-grow">
        {slide.content.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
      {slide.image_description && (
        <div className="mt-4 pt-4 border-t border-slate-700">
            <h4 className="text-sm font-semibold text-slate-400 mb-2 flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Image Suggestion
            </h4>
            <p className="text-xs text-slate-500 italic">
                "{slide.image_description}"
            </p>
        </div>
      )}
    </div>
  );
};

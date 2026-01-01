
import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { SlidePreview } from './components/SlidePreview';
import { Loader } from './components/Loader';
import { GenerationConfig } from './components/GenerationConfig';
import { generateSlidesFromText } from './services/geminiService';
import type { Slide } from './types';
import { AppStatus } from './types';
import { LogoIcon, DownloadIcon, AlertTriangleIcon, SparklesIcon } from './components/Icons';

declare var PptxGenJS: any;
declare var mammoth: any;

export default function App() {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [slideCount, setSlideCount] = useState(10);
  const [imagePrompt, setImagePrompt] = useState('');

  const handleFileProcess = useCallback(async (file: File) => {
    setStatus(AppStatus.PROCESSING);
    setError(null);
    setFileName(file.name.replace(/\.[^/.]+$/, ""));

    const reader = new FileReader();

    const processAndGenerateSlides = async (textContent: string | null) => {
      if (!textContent) {
        setError('Could not extract text content from the file.');
        setStatus(AppStatus.ERROR);
        return;
      }

      try {
        const generatedSlides = await generateSlidesFromText(textContent, slideCount, imagePrompt);
        setSlides(generatedSlides);
        setStatus(AppStatus.SUCCESS);
      } catch (e) {
        console.error(e);
        setError('Failed to generate slides. Please ensure your API key is configured and the file content is valid.');
        setStatus(AppStatus.ERROR);
      }
    };

    reader.onerror = () => {
      setError('Error reading the file.');
      setStatus(AppStatus.ERROR);
    };

    if (file.name.endsWith('.docx')) {
      reader.onload = async (event) => {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        if (arrayBuffer) {
          try {
            const result = await mammoth.extractRawText({ arrayBuffer });
            await processAndGenerateSlides(result.value);
          } catch (err) {
            console.error("Error parsing .docx file:", err);
            setError("Failed to parse the .docx file. It may be corrupted or in an unsupported format.");
            setStatus(AppStatus.ERROR);
          }
        } else {
          setError("Could not read the .docx file.");
          setStatus(AppStatus.ERROR);
        }
      };
      reader.readAsArrayBuffer(file);
    } else { // Handle .txt, .md
      reader.onload = async (event) => {
        const textContent = event.target?.result as string;
        await processAndGenerateSlides(textContent);
      };
      reader.readAsText(file);
    }
  }, [slideCount, imagePrompt]);

  const handleDownload = () => {
    if (slides.length === 0) return;

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';

    slides.forEach((slideData, index) => {
      const slide = pptx.addSlide();

      // Background color for all slides
      slide.background = { color: '1A202C' };

      // Title
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.25,
        w: '90%',
        h: 1,
        fontSize: 36,
        bold: true,
        color: 'FFFFFF',
        align: 'left',
      });
      
      // Content with bullet points
      slide.addText(slideData.content.join('\n'), {
        x: 0.5,
        y: 1.5,
        w: '90%',
        h: 3.5,
        fontSize: 18,
        color: 'E2E8F0',
        bullet: true,
        align: 'left',
      });
        
      // Slide number
      slide.addText(`Slide ${index + 1} of ${slides.length}`, {
        x: 0.5, y: '92%', w: '90%', h: 0.3, align: 'right', fontSize: 10, color: 'A0AEC0'
      });
      
      // Add image description as a speaker note
      if (slideData.image_description) {
        slide.addNotes(`Image Prompt Suggestion:\n${slideData.image_description}`);
      }
    });

    pptx.writeFile({ fileName: `${fileName}-presentation.pptx` });
  };
    
  const resetApp = () => {
    setStatus(AppStatus.IDLE);
    setSlides([]);
    setError(null);
    setFileName('');
  }

  const renderContent = () => {
    switch (status) {
      case AppStatus.PROCESSING:
        return (
          <div className="text-center">
            <Loader />
            <p className="mt-4 text-lg text-slate-300 animate-pulse">Analyzing content and crafting your presentation...</p>
            <p className="text-sm text-slate-400">This might take a moment.</p>
          </div>
        );
      case AppStatus.SUCCESS:
        return (
          <div className="w-full">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
               <div className="flex items-center gap-3">
                  <SparklesIcon/>
                  <h2 className="text-2xl font-bold text-white">Presentation Ready!</h2>
               </div>
               <div className="flex gap-4">
                <button onClick={resetApp} className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors duration-200">
                  Start Over
                </button>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75 transition-all duration-200"
                >
                  <DownloadIcon />
                  Download PPTX
                </button>
               </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {slides.map((slide, index) => (
                <SlidePreview key={index} slide={slide} number={index + 1} />
              ))}
            </div>
          </div>
        );
      case AppStatus.ERROR:
        return (
            <div className="text-center bg-red-900/20 border border-red-500/30 rounded-lg p-8">
              <AlertTriangleIcon className="mx-auto text-red-400" />
              <h3 className="mt-4 text-xl font-semibold text-red-300">An Error Occurred</h3>
              <p className="mt-2 text-red-400">{error}</p>
              <button onClick={resetApp} className="mt-6 px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors duration-200">
                  Try Again
              </button>
            </div>
        );
      case AppStatus.IDLE:
      default:
        return (
          <div className="text-center w-full max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
              PPT Genius
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              Upload your document, and let AI transform it into a professional PowerPoint presentation in seconds.
            </p>
            <div className="mt-8 space-y-8">
              <GenerationConfig 
                slideCount={slideCount}
                setSlideCount={setSlideCount}
                imagePrompt={imagePrompt}
                setImagePrompt={setImagePrompt}
              />
              <FileUpload onFileSelect={handleFileProcess} />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8 flex flex-col items-center">
       <header className="w-full max-w-7xl mx-auto mb-8 flex justify-start items-center">
        <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-xl font-bold text-slate-200">PPT Genius</span>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="w-full max-w-7xl mx-auto mt-8 text-center text-slate-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
}

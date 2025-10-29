import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { AspectRatio } from '../types';

// Extend the Window interface to include aistudio for TypeScript
// FIX: Define a named interface `AIStudio` and make `aistudio` optional on `Window`
// to resolve conflicts with other global declarations.
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  interface Window {
    aistudio?: AIStudio;
  }
}

const loadingMessages = [
  "Warming up the digital director's chair...",
  "The AI is storyboarding your scene...",
  "Rendering pixels into motion...",
  "This can take a few minutes, great art needs patience!",
  "Applying the final cinematic touches...",
  "Almost there, the premiere is about to begin!"
];

const VideoGenerator: React.FC = () => {
  const [apiKeySelected, setApiKeySelected] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const loadingIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setApiKeySelected(hasKey);
      }
    };
    checkApiKey();
  }, []);

  useEffect(() => {
    if (isLoading) {
      setLoadingMessage(loadingMessages[0]);
      let messageIndex = 1;
      loadingIntervalRef.current = window.setInterval(() => {
        setLoadingMessage(loadingMessages[messageIndex % loadingMessages.length]);
        messageIndex++;
      }, 5000);
    } else {
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
        loadingIntervalRef.current = null;
      }
    }
    return () => {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    };
  }, [isLoading]);

  const handleSelectKey = async () => {
    // FIX: Add a check for window.aistudio to prevent potential runtime errors.
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      // Assume success to avoid race conditions. If API call fails, we'll reset.
      setApiKeySelected(true);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // remove data:image/jpeg;base64,
        resolve(result.split(',')[1]);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setGeneratedVideoUrl(null);
      setError(null);
    }
  };

  const handleGenerateVideo = async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedVideoUrl(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const imageBase64 = await fileToBase64(imageFile);
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this image beautifully.',
        image: {
          imageBytes: imageBase64,
          mimeType: imageFile.type,
        },
        config: {
          numberOfVideos: 1,
          aspectRatio: aspectRatio,
          resolution: '720p', // Using 720p for faster generation
        }
      });
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }
      
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

      if (downloadLink) {
        // Must append API key to fetch the video
        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        if (!videoResponse.ok) {
            throw new Error(`Failed to download video: ${videoResponse.statusText}`);
        }
        const videoBlob = await videoResponse.blob();
        setGeneratedVideoUrl(URL.createObjectURL(videoBlob));
      } else {
        throw new Error('Video generation did not return a valid link.');
      }
      
    } catch (err: any) {
      console.error(err);
      let errorMessage = err.message || 'An unknown error occurred.';
      if (errorMessage.includes("Requested entity was not found")) {
        errorMessage = "Your API key is invalid. Please select a valid key.";
        setApiKeySelected(false);
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (!apiKeySelected) {
    return (
      <section id="video-generator" className="py-20 bg-brand-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-extrabold mb-4">AI Video Generation</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
                This feature requires a valid API key to generate videos with Google's Veo model. Please select your key to proceed.
                For more information on billing, please visit the{' '}
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-brand-gold underline hover:text-yellow-400">
                    billing documentation
                </a>.
            </p>
            <button
                onClick={handleSelectKey}
                className="bg-brand-gold text-brand-blue font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105 shadow-lg"
            >
                Select API Key
            </button>
        </div>
      </section>
    );
  }

  return (
    <section id="video-generator" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-brand-blue">Create a Video with Veo AI</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Upload an image, add a prompt, and watch our AI bring it to life as a stunning video.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Controls */}
          <div className="bg-brand-light p-8 rounded-lg shadow-lg space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">1. Upload an Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-gray-600">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-blue hover:text-blue-900 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-gold">
                                <span>Upload a file</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                </div>
            </div>
            
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">2. Add a Prompt (Optional)</label>
              <input 
                type="text" 
                name="prompt" 
                id="prompt" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A cinematic shot of a car driving through a city" 
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">3. Select Aspect Ratio</label>
              <div className="mt-2 flex space-x-4">
                {(['16:9', '9:16'] as AspectRatio[]).map(ratio => (
                    <label key={ratio} className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="aspectRatio" value={ratio} checked={aspectRatio === ratio} onChange={() => setAspectRatio(ratio)} className="focus:ring-brand-gold h-4 w-4 text-brand-blue border-gray-300" />
                        <span>{ratio} ({ratio === '16:9' ? 'Landscape' : 'Portrait'})</span>
                    </label>
                ))}
              </div>
            </div>

            <button 
                onClick={handleGenerateVideo}
                disabled={isLoading || !imageFile}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-brand-blue hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
                {isLoading ? 'Generating...' : 'Generate Video'}
            </button>

          </div>

          {/* Preview/Result */}
          <div className="bg-brand-dark rounded-lg shadow-lg flex items-center justify-center p-4 min-h-[400px]">
            {isLoading ? (
              <div className="text-center text-white">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-gold mx-auto"></div>
                <p className="mt-4 text-lg">{loadingMessage}</p>
              </div>
            ) : error ? (
              <div className="text-center text-red-400 p-4 bg-red-900/50 rounded-md">
                <h3 className="font-bold text-lg">Error</h3>
                <p>{error}</p>
              </div>
            ) : generatedVideoUrl ? (
                <video src={generatedVideoUrl} controls autoPlay loop className="max-w-full max-h-full rounded-md" />
            ) : imagePreview ? (
                <img src={imagePreview} alt="Uploaded preview" className="max-w-full max-h-[400px] rounded-md" />
            ) : (
              <div className="text-center text-gray-400">
                <p>Your generated video will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoGenerator;

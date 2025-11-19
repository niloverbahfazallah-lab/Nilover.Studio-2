
import React, { useState, useMemo } from 'react';
import ImageUploader from './components/ImageUploader';
import Selector from './components/Selector';
import Spinner from './components/Spinner';
import { LightingType, CameraAngle } from './types';
import type { ImageData } from './types';
import { generateProductImage } from './services/geminiService';

const App: React.FC = () => {
  const [productImage, setProductImage] = useState<ImageData | null>(null);
  const [referenceImage, setReferenceImage] = useState<ImageData | null>(null);
  const [lighting, setLighting] = useState<LightingType>(LightingType.NATURAL);
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>(CameraAngle.FRONT);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const productImagePreview = useMemo(() => {
    return productImage ? `data:${productImage.mimeType};base64,${productImage.base64}` : null;
  }, [productImage]);

  const referenceImagePreview = useMemo(() => {
    return referenceImage ? `data:${referenceImage.mimeType};base64,${referenceImage.base64}` : null;
  }, [referenceImage]);

  const handleGenerate = async () => {
    if (!productImage || !referenceImage) {
      setError('Please upload both a product and a reference image.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultBase64 = await generateProductImage(productImage, referenceImage, lighting, cameraAngle);
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'generated-product-image.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const isGenerateDisabled = isLoading || !productImage || !referenceImage;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <header className="py-4 px-4 sm:px-6 lg:px-8 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-center">
          <span className="text-indigo-400">Nilover’s</span> Studio
        </h1>
        <p className="text-center text-sm text-slate-400 mt-1">Powered by Nano Banana</p>
      </header>
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 sm:p-6 lg:p-8">
        {/* Controls Panel */}
        <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg flex flex-col gap-6 h-fit">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploader
              id="product-image"
              label="1. Upload Product Image"
              onImageUpload={setProductImage}
              imagePreviewUrl={productImagePreview}
            />
            <ImageUploader
              id="reference-image"
              label="2. Upload Style Reference"
              onImageUpload={setReferenceImage}
              imagePreviewUrl={referenceImagePreview}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-200 mb-4">3. Customize Shot</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Selector<LightingType>
                id="lighting-type"
                label="Lighting Type"
                options={Object.values(LightingType)}
                value={lighting}
                onChange={setLighting}
              />
              <Selector<CameraAngle>
                id="camera-angle"
                label="Camera Angle"
                options={Object.values(CameraAngle)}
                value={cameraAngle}
                onChange={setCameraAngle}
              />
            </div>
          </div>
          <div className="mt-auto pt-4">
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md flex items-center justify-center hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
            >
              {isLoading && <Spinner />}
              <span className={isLoading ? 'ml-3' : ''}>
                {isLoading ? 'Generating...' : 'Generate Image'}
              </span>
            </button>
            {error && <p className="text-red-400 text-sm mt-3 text-center">{error}</p>}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center min-h-[400px] lg:min-h-0">
          <div className="w-full max-w-lg aspect-square bg-slate-800 border-2 border-dashed border-slate-700 rounded-lg flex items-center justify-center relative">
            {isLoading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 rounded-lg">
                <div className="text-center">
                  <Spinner />
                  <p className="mt-4 text-slate-300">Conjuring creativity...</p>
                </div>
              </div>
            )}
            {generatedImage ? (
              <>
                <img src={generatedImage} alt="Generated product" className="w-full h-full object-contain rounded-lg" />
                <button
                  onClick={handleDownload}
                  className="absolute bottom-4 right-4 bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-500 transition-colors shadow-lg"
                  title="Download Image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </>
            ) : (
              !isLoading && (
                <div className="text-center text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.251.042.502.092.752.152v7.688c0 .314-.128.611-.357.833l-3.32 3.143a.75.75 0 01-1.06 0l-1.06-1.06a.75.75 0 010-1.06l3.32-3.143A2.25 2.25 0 019.75 10.5V3.104z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.25 3.104v5.714a2.25 2.25 0 00.659 1.591l4.426 4.218a.75.75 0 001.06 0l1.06-1.06a.75.75 0 000-1.06l-4.425-4.218A2.25 2.25 0 0014.25 10.5V3.104z" />
                  </svg>
                  <p className="mt-4 text-lg">Your masterpiece awaits</p>
                  <p className="text-sm">The generated image will appear here.</p>
                </div>
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

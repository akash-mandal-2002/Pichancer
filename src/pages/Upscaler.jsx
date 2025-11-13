import React, { useState } from "react";
import { imageEnhancer } from "../api/imageInhancerApi";
import "../Style/upscaler.css"
const Upscaler = () => {
  const [previewImage, setPreviewImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [usageCount, setUsageCount] = useState(0);
  const maximumUsage = 1;

  const handleImageChange = async (e) => {

    if (usageCount >= maximumUsage) {
      alert("You have reached the free limit! Please signup or login to use more.")
      return
    }
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
    try {
      const enhancedUrl = await imageEnhancer(file);
      setEnhancedImage(enhancedUrl);
      setUsageCount(usageCount + 1);
    } catch (error) {
      console.log(error);
    }
  };

  const handleRefresh = () => {
    window.location.reload();
  };
  return (
    <div className="">
      <div className="home flex justify-around items-center my-28">
        <div className="main_heading md:w-[40vw] space-y-4">
          <video
            className="rounded-2xl overflow-hidden object-cover object-center bg-ui-hover md:w-[15vw] aspect-1"
            src="https://cdn3.pixelcut.app/web/cms/Hero/upscaler.mp4"
            poster="https://cdn3.pixelcut.app/upscale_hero_e0c7e33eff.jpg"
            preload="auto"
            autoPlay
            loop
            playsInline
            muted
          >
            Your browser does not support the video tag.
          </video>
          <h1 className="text-5xl font-semibold text-[#2d3436]">
            Enhance your image quality for free with AI!
          </h1>
          <p className="text-md text-[#2d3436] font-mono">
            Our online AI image upscaler can boost your photo to 4K resolution
            in seconds. Try it now!
          </p>
        </div>
        <div className="bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-xl p-6 md:w-[30vw] md:h-[40vh] flex flex-col items-center justify-center gap-4 hover:bg-blue-50/70 transition-colors duration-200">
          <input
            type="file"
            id="fileInput"
            className="hidden"
            accept="image/png, image/jpeg, image/gif"
            onChange={handleImageChange}
          />

          <label
            htmlFor="fileInput"
            className="cursor-pointer flex flex-col items-center justify-center gap-4 w-full h-full text-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mx-auto text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-700">
              Upload your files
            </h3>
            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
            <span className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200">
              Select File
            </span>
          </label>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-around w-full max-w-6xl min-h-[60vh] border border-gray-300 mx-auto my-12 shadow-xl rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="flex-1 p-8 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-200">
          <div className="w-full text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Original</h2>
            <p className="text-gray-500">Before enhancement</p>
          </div>

          <div className="relative w-full max-w-md h-64 md:h-80 0 rounded-lg overflow-hidden flex items-center justify-center">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Original image"
                className="w-full h-full object-contain"
              />
            ) : (
              <p>There is No image</p>
            )}
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <span className="font-medium">Resolution:</span> 1920×1080
          </div>
        </div>
        <div className="flex-1 p-8 flex flex-col items-center">
          <div className="w-full text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Enhanced</h2>
            <p className="text-gray-500">AI-powered improvements</p>
          </div>

          <div className="relative w-full max-w-md h-64 md:h-80  rounded-lg overflow-hidden flex items-center justify-center">
            <div className="relative">
              <img
                src={enhancedImage}
                alt="Enhanced image"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col md:flex-row gap-4">
            <a href={enhancedImage}>
              <button className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 text-lg font-medium rounded-lg shadow-md transition-all transform hover:scale-105">
                Download HD (4K)
              </button>
            </a>
            <button
              className="border border-rose-600 text-rose-600 hover:bg-rose-50 px-8 py-3 text-lg font-medium rounded-lg transition-colors"
              onClick={handleRefresh}
            >
              Try Another
            </button>
          </div>

          <div className="mt-6 flex items-center text-sm text-gray-500">
            <span>Enhanced resolution: 3840×2160 (4K)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upscaler;

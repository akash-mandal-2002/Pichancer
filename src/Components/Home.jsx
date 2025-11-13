import "../Style/home.css";
import { BsStars } from "react-icons/bs";
import Image1 from "../../public/pic (7).jpeg";
import Image2 from "../../public/pic (8).jpeg";
import Image3 from "../../public/pic (9).jpeg";
import Bg_remover from "../../public/bg_remover.png";
import Image_upscale from "../../public/Image_upscale.png";
import Image_crop from "../../public/Image_crop.png";

const Home = () => {
  return (
    <div className="">
      <div className="first_sec">
        <div className="main_heading text-center space-y-6 mt-16">
          <div className="flex items-center space-x-2 md:space-x-3 sub_heading w-[90%]  md:w-[33%] px-1.5 py-3 md:p-2.5 rounded-full mx-auto">
            <span className="md:text-2xl text-xl text-[#7c86ff]">
              <BsStars />
            </span>
            <p className="md:text-lg text-[12px]">
             Upscale low-res photos and crop them accurately online.
            </p>
          </div>
          <div className="text-center my-16 max-w-4xl mx-auto px-4">
            {/* Main Heading */}
            <h1 className="md:text-7xl text-5xl font-bold text-gray-900 leading-16 mb-4 group">
              <span className="inline-block transform group-hover:scale-105 transition-transform duration-300">
                Transform Your Images
              </span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                In Seconds
              </span>
            </h1>

            {/* Subtitle */}
          </div>
        </div>
        <div className="relative flex justify-center mt-16 z-10">
          <img src={Image1} alt="Image1" className="md:w-56 w-28 rounded-xl " />
          <img
            src={Image2}
            alt="Image1"
            className="md:w-56 w-28 absolute rounded-xl left-12 top-3 md:left-[500px] md:top-[15px] -rotate-6"
          />
          <img
            src={Image3}
            alt="Image1"
            className="md:w-56 w-28 absolute rounded-xl right-12 top-3 md:right-[500px] md:top-[15px] rotate-6"
          />
        </div>
      </div>
      <div className="py-16 md:py-28 bg-gradient-to-b from-white to-gray-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-blue-700">
                AI-Powered Tools
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Unlock More Creative
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tools For Stunning Edits
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Enhance every detail, apply unique effects, and bring your vision
              to life with ease. Powered by advanced AI technology for
              professional results in seconds.
            </p>
          </div>

          {/* Features Grid */}
          <div className="space-y-32 md:space-y-48">
            {/* Feature 1 - Background Remover */}
            <div className="relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                {/* Image */}
                <div className="relative group">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500">
                    <img
                      src={Bg_remover}
                      alt="Background Remover Tool"
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                    AI Powered
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6 lg:space-y-8">
                  <div className="flex items-center space-x-3">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                      Remove Background
                    </h2>
                  </div>

                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                    Effortlessly remove image backgrounds in seconds with our
                    smart AI-powered tool. Simply upload your image and let our
                    advanced algorithm do the heavy lifting. Get clean,
                    professional-looking cutouts without any design skills
                    required.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium">
                        Perfect for social media & profiles
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium">
                        No technical skills needed
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium">
                        High-precision edge detection
                      </span>
                    </div>
                  </div>

                  <button className="group inline-flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg">
                    <span>Try Background Remover</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Feature 2 - Image Upscaler */}
            <div className="relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                {/* Content */}
                <div className="space-y-6 lg:space-y-8 lg:order-2">
                  <div className="flex items-center space-x-3">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                      Image Upscaler
                    </h2>
                  </div>

                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                    Enhance image quality and resolution instantly with our
                    AI-powered upscaler. Upload your photo and watch as our
                    smart technology sharpens details, boosts clarity, and makes
                    your images look crisp and vibrant in seconds.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium">
                        4x resolution enhancement
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium">
                        Perfect for printing & enlargements
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium">
                        Preserves original quality
                      </span>
                    </div>
                  </div>

                  <button className="group inline-flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg">
                    <span>Enhance Image Quality</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                </div>

                {/* Image */}
                <div className="relative group lg:order-1">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500">
                    <img
                      src={Image_upscale}
                      alt="Image Upscaler Tool"
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -top-4 -left-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                    4x Upscale
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 - Image Crop */}
            <div className="relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                {/* Image */}
                <div className="relative group">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500">
                    <img
                      src={Image_crop}
                      alt="Image Crop Tool"
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                    Smart Crop
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6 lg:space-y-8">
                  <div className="flex items-center space-x-3">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                      Image Crop
                    </h2>
                  </div>

                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                    Crop and resize your images with precision using our
                    intuitive tool. Whether you need specific dimensions for
                    social media, websites, or print, get perfect results every
                    time with our smart cropping assistance.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="font-medium">
                        Preset ratios for all platforms
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="font-medium">
                        Pixel-perfect precision
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="font-medium">
                        Batch cropping available
                      </span>
                    </div>
                  </div>

                  <button className="group inline-flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg">
                    <span>Start Cropping</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="py-16 md:py-28 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 md:space-y-12">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 border border-blue-200">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-blue-700">
                All-in-One Photo Editing Platform
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Your All-in-One
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Photo Editing Toolkit
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Pichancer is your complete photo editing workspace designed for
                creators, brands, and businesses. From removing backgrounds and
                cropping images to enhancing photo quality—we make professional
                editing fast, simple, and hassle-free.
              </p>
            </div>

            {/* Features Grid */}
            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 py-6 max-w-2xl mx-auto">
        {[
          { icon: "🎯", text: "Precise" },
          { icon: "⚡", text: "Fast" },
          { icon: "🎨", text: "Creative" },
          { icon: "🛠️", text: "Powerful" }
        ].map((feature, index) => (
          <div 
            key={index}
            className="flex flex-col items-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <span className="text-2xl mb-2">{feature.icon}</span>
            <span className="text-sm font-medium text-gray-700">{feature.text}</span>
          </div>
        ))}
      </div> */}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Start Editing Free</span>
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <button className="group px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-2xl hover:border-gray-400 hover:bg-white/50 backdrop-blur-sm transition-all duration-300 transform hover:scale-105">
                <span className="flex items-center space-x-2">
                  <span>View Demo</span>
                  <svg
                    className="w-5 h-5 group-hover:scale-110 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {/* Trust Badge */}
            <div className="pt-8">
              <div className="inline-flex items-center space-x-2 text-sm text-gray-500 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-gray-200">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-2 border-white"
                    ></div>
                  ))}
                </div>
                <span>
                  Join{" "}
                  <span className="font-semibold text-gray-700">10,000+</span>{" "}
                  creators already using Pichancer
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

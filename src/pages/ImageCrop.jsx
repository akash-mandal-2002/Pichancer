import React, { useState, useRef } from "react";
import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  convertToPixelCrop,
} from "react-image-crop";

import { canvasPreview } from "../lib/CanvasPreview";
import { useDebounceEffect } from "../lib/useDebounceEffect";
import "react-image-crop/dist/ReactCrop.css";
import { IoCheckmark } from "react-icons/io5";
function centerAspectCrop(mediaWidth, mediaHeight, aspect) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

export default function App() {
  const [imgSrc, setImgSrc] = useState("");
  const previewCanvasRef = useRef(null);
  const imgRef = useRef(null);
  const hiddenAnchorRef = useRef(null);
  const blobUrlRef = useRef("");
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState();
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [aspect, setAspect] = useState(16 / 9);

  function onSelectFile(e) {
    if (e.target.files && e.target.files.length > 0) {
      setCrop(undefined);
      const reader = new FileReader();
      reader.addEventListener("load", () =>
        setImgSrc(reader.result?.toString() || "")
      );
      reader.readAsDataURL(e.target.files[0]);
    }
  }

  function onImageLoad(e) {
    if (aspect) {
      const { width, height } = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    }
  }

  async function onDownloadCropClick() {
    const image = imgRef.current;
    const previewCanvas = previewCanvasRef.current;
    if (!image || !previewCanvas || !completedCrop) {
      alert("Crop canvas does not exist");
      return;
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const offscreen = new OffscreenCanvas(
      completedCrop.width * scaleX,
      completedCrop.height * scaleY
    );
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
      alert("No 2D context");
      return;
    }

    ctx.drawImage(
      previewCanvas,
      0,
      0,
      previewCanvas.width,
      previewCanvas.height,
      0,
      0,
      offscreen.width,
      offscreen.height
    );

    const blob = await offscreen.convertToBlob({
      type: "image/png",
    });

    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    blobUrlRef.current = URL.createObjectURL(blob);

    if (hiddenAnchorRef.current) {
      hiddenAnchorRef.current.href = blobUrlRef.current;
      hiddenAnchorRef.current.click();
    }
  }

  useDebounceEffect(
    async () => {
      if (
        completedCrop?.width &&
        completedCrop?.height &&
        imgRef.current &&
        previewCanvasRef.current
      ) {
        canvasPreview(
          imgRef.current,
          previewCanvasRef.current,
          completedCrop,
          scale,
          rotate
        );
      }
    },
    100,
    [completedCrop, scale, rotate]
  );

  function handleToggleAspectClick() {
    if (aspect) {
      setAspect(undefined);
    } else {
      setAspect(16 / 9);

      if (imgRef.current) {
        const { width, height } = imgRef.current;
        const newCrop = centerAspectCrop(width, height, 16 / 9);
        setCrop(newCrop);
        setCompletedCrop(convertToPixelCrop(newCrop, width, height));
      }
    }
  }

  return (
    <div className="">
      {!imgSrc && (
        <div className="home flex flex-col md:flex-row justify-center items-center">
          <div className="main_heading md:w-[40vw] space-y-4">
            <video
              className="rounded-2xl overflow-hidden object-cover object-center bg-ui-hover md:w-[35vw] aspect-1"
              src="https://www.adobe.com/express/feature/image/media_1a684ab620fa94561d8d2b709aa31593e01c5077a.mp4"
              preload="auto"
              autoPlay
              loop
              playsInline
              muted
            ></video>
          </div>
          <div className="bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-xl p-6 md:w-[30vw] md:h-[40vh] flex flex-col items-center justify-center gap-4 hover:bg-blue-50/70 transition-colors duration-200">
            <input
              type="file"
              id="fileInput"
              className="hidden"
              accept="image/png, image/jpeg, image/gif"
              onChange={onSelectFile}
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
      )}
      <div className="relative flex flex-col md:flex-row  mt-6 md:mt-14">
        {imgSrc && (
          <div className="Crop-Controls md:p-3 w-[90%] md:w-[40%] m-auto">
            <div className="space-y-2 mb-8 md:mb-[50px]">
              <h1 className="md:text-5xl text-4xl font-bold text-[#2d3436]">
                Smart Crop. Sleek Results.
              </h1>
              <p className="text-md font-semibold text-[#515151]">
                Drag, snap, and export like a pro—no design skills needed.
              </p>
            </div>
            <div className="flex flex-col  md:flex-row md:space-y-0 space-y-8 md:space-x-8">
              <div className="flex items-center flex-col">
                <label htmlFor="scale-input" className="text-xl">
                  Scale:{" "}
                </label>
                <input
                  id="scale-input"
                  type="number"
                  step="0.1"
                  className="text-xl border border-gray-400 rounded-md p-2 text-center outline-0"
                  value={scale}
                  disabled={!imgSrc}
                  onChange={(e) => setScale(Number(e.target.value))}
                />
              </div>
              <div className="flex items-center flex-col">
                <label htmlFor="rotate-input" className="text-xl">
                  Rotate:{" "}
                </label>
                <input
                  id="rotate-input"
                  type="number"
                  className="text-xl border border-gray-400 rounded-md p-2 text-center outline-0"
                  value={rotate}
                  disabled={!imgSrc}
                  onChange={(e) =>
                    setRotate(
                      Math.min(180, Math.max(-180, Number(e.target.value)))
                    )
                  }
                />
              </div>
            </div>
            <div className="md:relative absolute md:top-0 top-[50rem]">
              <div className="flex flex-col md:flex-row items-center  mt-12 justify-center space-y-8 md:mr-[170px]">
                <button
                  onClick={handleToggleAspectClick}
                  className="text-lg px-5 text-center m-auto bg-neutral-300 text-neutral-800 rounded-full p-2.5 transition-all transform hover:scale-105 hover:cursor-pointer my-3 md:my-0"
                >
                  Freefrom {aspect ? "off" : "on"}
                </button>
                <div>
                  <button
                    className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 text-lg font-medium rounded-lg shadow-md transition-all transform hover:scale-105 hover:cursor-pointer"
                    onClick={onDownloadCropClick}
                  >
                    Download
                  </button>
                  <a
                    href="#hidden"
                    ref={hiddenAnchorRef}
                    download
                    style={{
                      position: "absolute",
                      top: "-200vh",
                      visibility: "hidden",
                    }}
                  >
                    Hidden download
                  </a>
                </div>
              </div>

              <div className="flex justify-around md:mr-[80px] mt-12 md:mt-4">
                <div className="flex items-center space-x-3">
                  <span className="bg-rose-300 text-rose-900 rounded-full p-1">
                    <IoCheckmark />
                  </span>
                  <p>Free to use</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="bg-rose-300 text-rose-900 rounded-full p-1">
                    <IoCheckmark />
                  </span>
                  <p>No credit card required</p>
                </div>
              </div>
            </div>
          </div>
        )}
        {imgSrc && (
          <div className="bg-gray-200 flex justify-between my-60 mx-auto w-[90%]  md:w-[50%] mt-16  p-4 rounded-2xl">
            <div className="">
              {!!imgSrc && (
                <ReactCrop
                  className=""
                  crop={crop}
                  onChange={(_, percentCrop) => setCrop(percentCrop)}
                  onComplete={(c) => setCompletedCrop(c)}
                  aspect={aspect}
                  minHeight={100}
                >
                  <img
                    ref={imgRef}
                    alt="Crop me"
                    className="w-[100%]  h-96"
                    src={imgSrc}
                    style={{
                      transform: `scale(${scale}) rotate(${rotate}deg)`,
                    }}
                    onLoad={onImageLoad}
                  />
                </ReactCrop>
              )}
            </div>
            <div className="">
              {!!completedCrop && (
                <>
                  <div>
                    <canvas
                      ref={previewCanvasRef}
                      style={{
                        objectFit: "contain",
                        width: completedCrop.width,
                        height: completedCrop.height,
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

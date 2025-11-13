import Bg_remover from "../../public/bg_remover.png";
// import imglyRemoveBackground from "@imgly/background-removal"
const ImageBackground = () => {
  const onSelectFile = (e) => {
    // if (e.target.files && e.target.files.length > 0) {
    //   const image_src = e.target.files;
    //   imglyRemoveBackground(image_src).then((blob) => {
    //     const url = URL.createObjectURL(blob);
    //     console.log(url);
    //   });
    // }
    console.log(e);
  };
  return (
    <div className="">
      <div className="home flex justify-around items-center my-28">
        <div className="main_heading md:w-[40vw] space-y-4">
          <img src={Bg_remover} alt="image_background" className="md:w-[80%]" />
          <h1 className="text-5xl font-semibold text-[#2d3436]">
            Remove Background from Images Instantly with Pichancer
          </h1>
          <p className="text-md text-[#2d3436] font-mono">
            Effortlessly erase backgrounds from any photo using Pixelcut’s
            AI-powered tool. It’s completely free—no sign-up needed!
          </p>
        </div>
        <div className="bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-xl p-6 md:w-[30vw] md:h-[40vh] flex flex-col items-center justify-center gap-4 hover:bg-blue-50/70 transition-colors duration-200 mb-32">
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
    </div>
  );
};

export default ImageBackground;

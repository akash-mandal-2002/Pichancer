import { MdOutlineFileUpload } from "react-icons/md";
import { PDFDocument } from "pdf-lib";
const PdfCompressor = () => {
  const onSelectFile = async (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      pdfDoc.setTitle("");
      pdfDoc.setAuthor("");
      pdfDoc.setSubject("");
      pdfDoc.setKeywords([]);
      const compressedPdfBytes = await pdfDoc.save();
      const compressedBlob = new Blob([compressedPdfBytes], {
        type: "pdf",
      });

      const downloadLink = document.createElement("a");
      downloadLink.href = URL.createObjectURL(compressedBlob);
      downloadLink.download = "compressed.pdf";
      downloadLink.click();

      console.log("Compression done!");

      return compressedBlob;
    }
  };

  return (
    <div className="">
      <div className="flex justify-between items-center border-4 border-blue-300 border-dashed w-[60%] h-[20vw] mx-auto m-12 p-16 rounded-xl">
        <div className="mt-16">
          <div className="space-y-2">
            <h1 className="text-5xl font-semibold text-neutral-700">
              Compressed PDF
            </h1>
            <p className="text-xl text-neutral-600 w-[80%]">
              Drag and drop a PDF to reduce its file size with our PDF
              compressor.
            </p>
          </div>
          <div className="bg-blue-200  rounded-xl p-6 md:w-[10vw] md:h-[8vh] flex flex-col items-center justify-center gap-4 hover:bg-blue-50/70 transition-colors duration-200 my-12 hover:cursor-pointer">
            <input
              type="file"
              id="fileInput"
              className="hidden"
              onChange={onSelectFile}
            />

            <label
              htmlFor="fileInput"
              className="cursor-pointer flex flex-col items-center justify-center gap-4 w-full h-full text-center"
            >
              <h3 className="text-lg font-medium text-gray-700">Select File</h3>
            </label>
          </div>
        </div>
        <div className="">
          <span className="text-[10rem] text-blue-400">
            <MdOutlineFileUpload />
          </span>
        </div>
      </div>
    </div>
  );
};

export default PdfCompressor;

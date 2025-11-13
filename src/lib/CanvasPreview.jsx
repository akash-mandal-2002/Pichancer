const TO_RADIANS = Math.PI / 180;

/**
 * Draws a cropped and transformed preview of the image to a canvas.
 * @param {HTMLImageElement} image - The source image.
 * @param {HTMLCanvasElement} canvas - The target canvas element.
 * @param {Object} crop - The crop object with x, y, width, and height (in pixels).
 * @param {number} scale - Scale factor (default is 1).
 * @param {number} rotate - Rotation in degrees (default is 0).
 */
export async function canvasPreview(image, canvas, crop, scale = 1, rotate = 0) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('No 2D context');
  }

  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;

  const pixelRatio = window.devicePixelRatio;

  canvas.width = Math.floor(crop.width * scaleX * pixelRatio);
  canvas.height = Math.floor(crop.height * scaleY * pixelRatio);

  ctx.scale(pixelRatio, pixelRatio);
  ctx.imageSmoothingQuality = 'high';

  const cropX = crop.x * scaleX;
  const cropY = crop.y * scaleY;

  const rotateRads = rotate * TO_RADIANS;
  const centerX = image.naturalWidth / 2;
  const centerY = image.naturalHeight / 2;

  ctx.save();

  ctx.translate(-cropX, -cropY);     
  ctx.translate(centerX, centerY);   
  ctx.rotate(rotateRads);            
  ctx.scale(scale, scale);        
  ctx.translate(-centerX, -centerY);
  ctx.drawImage(
    image,
    0,
    0,
    image.naturalWidth,
    image.naturalHeight,
    0,
    0,
    image.naturalWidth,
    image.naturalHeight
  );

  ctx.restore();
}

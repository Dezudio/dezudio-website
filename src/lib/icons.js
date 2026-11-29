import sharp from 'sharp';

export const iconSizes = [48, 72, 96, 144, 192, 256, 384, 512];

// Renders src/images/icon.png as a square PNG of the given size.
export const iconResponse = async (size) => {
  const png = await sharp('src/images/icon.png')
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};

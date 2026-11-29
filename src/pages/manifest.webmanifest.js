import { iconSizes } from '../lib/icons';

export const GET = () =>
  Response.json({
    icons: iconSizes.map((size) => ({
      src: `icons/icon-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
    })),
  });

import { iconResponse, iconSizes } from '../../lib/icons';

export const getStaticPaths = () =>
  iconSizes.map((size) => ({ params: { size: `${size}x${size}` } }));

export const GET = ({ params }) =>
  iconResponse(Number(params.size.split('x')[0]));

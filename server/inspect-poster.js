import sharp from 'sharp';

const metadata = await sharp('../client/public/images/farm-poster.jpg').metadata();
console.log('Poster metadata:', metadata);
process.exit(0);

import sharp from 'sharp';

// Crop the title region to verify exact coordinates
await sharp('../client/public/images/farm-poster.jpg')
  .extract({ left: 30, top: 50, width: 520, height: 260 })
  .toFile('./title-region.jpg');

console.log('Extracted title-region.jpg');
process.exit(0);

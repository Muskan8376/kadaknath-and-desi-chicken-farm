import sharp from 'sharp';

// Exact bounds:
// left: 20, top: 76, width: 496, height: 172
const patchWidth = 496;
const patchHeight = 172;

const svgOverlay = `
<svg width="${patchWidth}" height="${patchHeight}" viewBox="0 0 ${patchWidth} ${patchHeight}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow1" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="2" dy="3" stdDeviation="1" flood-color="#042613" flood-opacity="0.8"/>
    </filter>
    <filter id="shadow2" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="2" dy="3" stdDeviation="1" flood-color="#241006" flood-opacity="0.8"/>
    </filter>
  </defs>

  <!-- Clean pure white background patch matching poster paper -->
  <rect x="0" y="0" width="${patchWidth}" height="${patchHeight}" fill="#ffffff" />

  <!-- Line 1: KADAKNATH & DESI -->
  <text x="248" y="74" 
        font-family="'Impact', 'Arial Black', sans-serif" 
        font-size="52" 
        font-weight="900" 
        fill="#0b5228" 
        text-anchor="middle" 
        letter-spacing="0.5"
        filter="url(#shadow1)">KADAKNATH &amp; DESI</text>

  <!-- Line 2: CHICKEN FARM -->
  <text x="248" y="146" 
        font-family="'Impact', 'Arial Black', sans-serif" 
        font-size="52" 
        font-weight="900" 
        fill="#4d2410" 
        text-anchor="middle" 
        letter-spacing="1"
        filter="url(#shadow2)">CHICKEN FARM</text>
</svg>
`;

// Use farm-poster-original-backup.jpg as base (or farm-poster.jpg)
const baseImage = '../client/public/images/farm-poster-original-backup.jpg';

await sharp(baseImage)
  .composite([
    {
      input: Buffer.from(svgOverlay),
      left: 20,
      top: 76,
    },
  ])
  .jpeg({ quality: 95 })
  .toFile('../client/public/images/farm-poster.jpg');

console.log('Successfully updated client/public/images/farm-poster.jpg with CHICKEN FARM!');
process.exit(0);


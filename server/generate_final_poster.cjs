const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generatePoster() {
  const patchLeft = 36;
  const patchTop = 80;
  const patchWidth = 480;
  const patchHeight = 158;

  // Create seamless feathered background patch
  const patchData = Buffer.alloc(patchWidth * patchHeight * 4);
  const feather = 5;

  for (let y = 0; y < patchHeight; y++) {
    const ty = y / (patchHeight - 1);
    for (let x = 0; x < patchWidth; x++) {
      const tx = x / (patchWidth - 1);
      const idx = (y * patchWidth + x) * 4;

      // Smooth background color interpolation
      // Top-left: [250, 252, 251]
      // Top-right: [244, 250, 254]
      // Bottom-left: [248, 250, 248]
      // Bottom-right: [246, 250, 253]
      const r = Math.round(250 * (1 - tx) * (1 - ty) + 244 * tx * (1 - ty) + 248 * (1 - tx) * ty + 246 * tx * ty);
      const g = Math.round(252 * (1 - tx) * (1 - ty) + 250 * tx * (1 - ty) + 250 * (1 - tx) * ty + 250 * tx * ty);
      const b = Math.round(251 * (1 - tx) * (1 - ty) + 254 * tx * (1 - ty) + 248 * (1 - tx) * ty + 253 * tx * ty);

      patchData[idx] = r;
      patchData[idx + 1] = g;
      patchData[idx + 2] = b;

      // Feathering along edges
      const dist = Math.min(x, patchWidth - 1 - x, y, patchHeight - 1 - y);
      if (dist < feather) {
        patchData[idx + 3] = Math.round((dist / feather) * 255);
      } else {
        patchData[idx + 3] = 255;
      }
    }
  }

  const bgBuffer = await sharp(patchData, {
    raw: { width: patchWidth, height: patchHeight, channels: 4 }
  }).png().toBuffer();

  // SVG for high-res typography with drop shadows and 3D gradient fills
  const svgText = `
    <svg width="${patchWidth}" height="${patchHeight}" viewBox="0 0 ${patchWidth} ${patchHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Rich Kadaknath Emerald Green 3D Gradient -->
        <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#157c37" />
          <stop offset="35%" stop-color="#0e5824" />
          <stop offset="80%" stop-color="#053b16" />
          <stop offset="100%" stop-color="#02270d" />
        </linearGradient>

        <!-- Rich Earthy Brown 3D Gradient -->
        <linearGradient id="brownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#68300f" />
          <stop offset="35%" stop-color="#4e2208" />
          <stop offset="80%" stop-color="#381504" />
          <stop offset="100%" stop-color="#240c01" />
        </linearGradient>

        <filter id="shadowGreen" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1.5" dy="2.2" stdDeviation="1.0" flood-color="#021c09" flood-opacity="0.45"/>
        </filter>

        <filter id="shadowBrown" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1.5" dy="2.2" stdDeviation="1.0" flood-color="#1e0a02" flood-opacity="0.45"/>
        </filter>
      </defs>

      <!-- Headline: KADAKNATH & DESI -->
      <g filter="url(#shadowGreen)">
        <text 
          x="${patchWidth / 2}" 
          y="68" 
          text-anchor="middle" 
          dominant-baseline="middle"
          font-family="Impact, sans-serif" 
          font-size="52" 
          font-weight="900"
          fill="url(#greenGrad)" 
          stroke="#ffffff" 
          stroke-width="3.5" 
          stroke-linejoin="round"
          stroke-linecap="round"
          paint-order="stroke fill"
          letter-spacing="0.5"
        >KADAKNATH &amp; DESI</text>
      </g>

      <!-- Subheadline: POULTRY FARM -->
      <g filter="url(#shadowBrown)">
        <text 
          x="${patchWidth / 2}" 
          y="126" 
          text-anchor="middle" 
          dominant-baseline="middle"
          font-family="Impact, sans-serif" 
          font-size="48" 
          font-weight="900"
          fill="url(#brownGrad)" 
          stroke="#ffffff" 
          stroke-width="3.2" 
          stroke-linejoin="round"
          stroke-linecap="round"
          paint-order="stroke fill"
          letter-spacing="2"
        >POULTRY FARM</text>
      </g>
    </svg>
  `;

  const textBuffer = await sharp(Buffer.from(svgText)).png().toBuffer();

  const originalImagePath = path.join(__dirname, '../client/public/images/farm-poster.jpg');
  const backupImagePath = path.join(__dirname, '../client/public/images/farm-poster-original-backup.jpg');
  
  if (!fs.existsSync(backupImagePath)) {
    fs.copyFileSync(originalImagePath, backupImagePath);
    console.log('Backed up original flyer to farm-poster-original-backup.jpg');
  }

  // Composite background patch then typography
  const updatedPosterBuffer = await sharp(backupImagePath)
    .composite([
      { input: bgBuffer, left: patchLeft, top: patchTop },
      { input: textBuffer, left: patchLeft, top: patchTop }
    ])
    .jpeg({ quality: 96 })
    .toBuffer();

  fs.writeFileSync(path.join(__dirname, '../client/public/images/farm-poster.jpg'), updatedPosterBuffer);
  console.log('Updated farm-poster.jpg successfully!');
}

generatePoster().catch(console.error);

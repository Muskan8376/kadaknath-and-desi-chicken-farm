const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generatePerfectPoster() {
  const originalImagePath = path.join(__dirname, '../client/public/images/farm-poster-original-backup.jpg');
  const img = sharp(originalImagePath);
  const { data: origData, info } = await img.raw().toBuffer({ resolveWithObject: true });

  const getOrig = (x, y) => {
    const clampedX = Math.max(0, Math.min(info.width - 1, Math.round(x)));
    const clampedY = Math.max(0, Math.min(info.height - 1, Math.round(y)));
    const idx = (clampedY * info.width + clampedX) * info.channels;
    return [origData[idx], origData[idx + 1], origData[idx + 2]];
  };

  const patchLeft = 20;
  const patchTop = 72;
  const patchRight = 528;
  const patchBottom = 246;
  const patchWidth = patchRight - patchLeft; // 508
  const patchHeight = patchBottom - patchTop; // 174

  const patchData = Buffer.alloc(patchWidth * patchHeight * 4);

  for (let py = 0; py < patchHeight; py++) {
    const y = patchTop + py;
    const ty = py / (patchHeight - 1);

    for (let px = 0; px < patchWidth; px++) {
      const x = patchLeft + px;
      const tx = px / (patchWidth - 1);
      const idx = (py * patchWidth + px) * 4;

      // Sample original sky at top (y=72) and right (x=528)
      const [topR, topG, topB] = getOrig(x, patchTop);
      const [rightR, rightG, rightB] = getOrig(patchRight, y);

      const baseR = Math.round((1 - tx) * 254 + tx * rightR);
      const baseG = Math.round((1 - tx) * 255 + tx * rightG);
      const baseB = Math.round((1 - tx) * 253 + tx * rightB);

      const r = Math.round((1 - ty) * topR + ty * baseR);
      const g = Math.round((1 - ty) * topG + ty * baseG);
      const b = Math.round((1 - ty) * topB + ty * baseB);

      patchData[idx] = r;
      patchData[idx + 1] = g;
      patchData[idx + 2] = b;

      // Alpha feathering:
      let alpha = 1.0;
      const distRight = patchWidth - 1 - px;
      const distLeft = px;
      const distTop = py;
      const distBottom = patchHeight - 1 - py;

      if (distRight < 14) alpha = Math.min(alpha, distRight / 14);
      if (distLeft < 4) alpha = Math.min(alpha, distLeft / 4);
      if (distTop < 3) alpha = Math.min(alpha, distTop / 3);
      // Feather bottom only at the very last pixel to completely cover the old 'F'
      if (distBottom < 1) alpha = Math.min(alpha, 0.5);

      patchData[idx + 3] = Math.round(alpha * 255);
    }
  }

  const bgBuffer = await sharp(patchData, {
    raw: { width: patchWidth, height: patchHeight, channels: 4 }
  }).png().toBuffer();

  const centerX = 255;

  const svgText = `
    <svg width="${patchWidth}" height="${patchHeight}" viewBox="0 0 ${patchWidth} ${patchHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Rich Kadaknath Emerald Green 3D Gradient -->
        <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#18863c" />
          <stop offset="35%" stop-color="#0f5c27" />
          <stop offset="78%" stop-color="#053c16" />
          <stop offset="100%" stop-color="#02270d" />
        </linearGradient>

        <!-- Rich Earthy Brown 3D Gradient -->
        <linearGradient id="brownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6a310f" />
          <stop offset="35%" stop-color="#4f2208" />
          <stop offset="78%" stop-color="#381504" />
          <stop offset="100%" stop-color="#240c01" />
        </linearGradient>

        <filter id="shadowGreen" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1.5" dy="2.4" stdDeviation="1.0" flood-color="#021c09" flood-opacity="0.45"/>
        </filter>

        <filter id="shadowBrown" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1.5" dy="2.4" stdDeviation="1.0" flood-color="#1e0a02" flood-opacity="0.45"/>
        </filter>
      </defs>

      <!-- Headline: KADAKNATH & DESI -->
      <g filter="url(#shadowGreen)">
        <text 
          x="${centerX}" 
          y="74" 
          text-anchor="middle" 
          dominant-baseline="middle"
          font-family="Impact, sans-serif" 
          font-size="54" 
          font-weight="900"
          fill="url(#greenGrad)" 
          stroke="#ffffff" 
          stroke-width="3.5" 
          stroke-linejoin="round"
          stroke-linecap="round"
          paint-order="stroke fill"
          letter-spacing="0.8"
        >KADAKNATH &amp; DESI</text>
      </g>

      <!-- Subheadline: POULTRY FARM -->
      <g filter="url(#shadowBrown)">
        <text 
          x="${centerX}" 
          y="134" 
          text-anchor="middle" 
          dominant-baseline="middle"
          font-family="Impact, sans-serif" 
          font-size="50" 
          font-weight="900"
          fill="url(#brownGrad)" 
          stroke="#ffffff" 
          stroke-width="3.2" 
          stroke-linejoin="round"
          stroke-linecap="round"
          paint-order="stroke fill"
          letter-spacing="2.5"
        >POULTRY FARM</text>
      </g>
    </svg>
  `;

  const textBuffer = await sharp(Buffer.from(svgText)).png().toBuffer();

  // Composite background patch then typography onto original image
  const updatedPosterBuffer = await sharp(originalImagePath)
    .composite([
      { input: bgBuffer, left: patchLeft, top: patchTop },
      { input: textBuffer, left: patchLeft, top: patchTop }
    ])
    .jpeg({ quality: 97 })
    .toBuffer();

  const finalTarget = path.join(__dirname, '../client/public/images/farm-poster.jpg');
  fs.writeFileSync(finalTarget, updatedPosterBuffer);
  console.log('Final farm-poster.jpg saved successfully to:', finalTarget);
}

generatePerfectPoster().catch(console.error);

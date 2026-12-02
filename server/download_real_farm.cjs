const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const targetImages = [
  {
    name: 'farm-kadaknath-rooster.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Kadaknath-Chicken.jpg',
  },
  {
    name: 'farm-kadaknath-pair.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Kadaknath_pair.jpg',
  },
  {
    name: 'farm-pasture-range.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Free_range_chickens_in_pasture_-_geograph.org.uk_-_1132932.jpg',
  },
  {
    name: 'farm-poultry-shed.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Poultry_shed_for_free_range_chickens_-_geograph.org.uk_-_1132924.jpg',
  }
];

async function downloadAndOptimize() {
  const publicDir = path.join(__dirname, '../client/public/images');
  const distDir = path.join(__dirname, '../client/dist/images');

  for (const item of targetImages) {
    try {
      console.log(`Downloading ${item.name}...`);
      const res = await fetch(item.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Referer': 'https://commons.wikimedia.org/'
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawBuf = Buffer.from(await res.arrayBuffer());

      const optimizedBuf = await sharp(rawBuf)
        .resize({ width: 1200, height: 900, fit: 'cover', withoutEnlargement: true })
        .jpeg({ quality: 88 })
        .toBuffer();

      fs.writeFileSync(path.join(publicDir, item.name), optimizedBuf);
      if (fs.existsSync(distDir)) {
        fs.writeFileSync(path.join(distDir, item.name), optimizedBuf);
      }
      console.log(`Optimized and saved ${item.name} (${optimizedBuf.length} bytes)`);
    } catch (err) {
      console.error(`Error with ${item.name}:`, err.message);
    }
  }
}

downloadAndOptimize();

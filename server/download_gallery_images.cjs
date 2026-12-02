const fs = require('fs');
const path = require('path');

const images = [
  {
    name: 'farm-open-pasture.jpg',
    url: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80',
    title: 'Open Pasture Range',
    caption: 'Expansive green grasslands at Vill. Bandhwari, Gurugram where our flock roams freely in fresh air.'
  },
  {
    name: 'farm-flock-grazing.jpg',
    url: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80',
    title: 'Free-Range Desi & Kadaknath Roaming',
    caption: 'Our birds spend their days actively foraging for insects, seeds, and fresh grass shoots.'
  },
  {
    name: 'farm-natural-feed.jpg',
    url: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1200&q=80',
    title: '100% Herbal & Natural Feeding',
    caption: 'Infused with neem leaves, turmeric, moringa, crushed maize, and spirulina with zero synthetic additives.'
  },
  {
    name: 'farm-egg-collection.jpg',
    url: 'https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=1200&q=80',
    title: 'Daily Fresh Egg Gathering',
    caption: 'Gathered by hand daily from clean straw nesting boxes, packed within hours of laying.'
  },
  {
    name: 'farm-hygienic-shelter.jpg',
    url: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1200&q=80',
    title: 'Spacious & Clean Night Shelter',
    caption: 'Well-ventilated, sunlit sheds with clean drinking water and plenty of perching room.'
  },
  {
    name: 'farm-black-birds.jpg',
    url: 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?auto=format&fit=crop&w=1200&q=80',
    title: 'Healthy Energetic Kadaknath Flock',
    caption: 'Pure black GI-tagged Kadaknath breed thriving in ethical, chemical-free living conditions.'
  }
];

async function downloadImages() {
  const targetDir = path.join(__dirname, '../client/public/images');
  for (const item of images) {
    try {
      console.log(`Downloading ${item.name}...`);
      const res = await fetch(item.url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(path.join(targetDir, item.name), buf);
      console.log(`Saved ${item.name} (${buf.length} bytes)`);
    } catch (err) {
      console.error(`Failed ${item.name}:`, err.message);
    }
  }
}

downloadImages();

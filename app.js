const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const config = require('./config.json');

// Load assets
const bgImage = await loadImage('./assets/marvel_pixel_bg.jpg');
const font = fs.readFileSync('./assets/badaboom.ttf');

config.lyrics.forEach((lyric, i) => {
  const canvas = createCanvas(1920, 1080);
  const ctx = canvas.getContext('2d');
  
  // Draw background
  ctx.drawImage(bgImage, 0, 0);
  
  // Style teks berdasarkan config
  ctx.font = `${lyric.size}px "BadaBoom"`;
  ctx.fillStyle = lyric.color;
  ctx.textAlign = 'center';
  
  // Draw text + efek
  ctx.fillText(lyric.text, 960, 540);
  
  // Simpan frame
  fs.writeFileSync(`./output/frame_${i}.png`, canvas.toBuffer());
});

console.log('✅ Frame siap! Gunakan FFmpeg untuk convert ke video.');

// scene.html ni kadrma-kadr suratga olib, ovoz bilan MP4 video yasaydi.
// Ishlatish:  node render.js            -> dibo-reklama.mp4
//             node render.js preview    -> preview/*.png (bir nechta kadr)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const DIR = __dirname;
const FPS = 30;
const DURATION = 16.4; // ovoz 15.96 s + kichik pauza
const preview = process.argv[2] === 'preview';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file://' + path.join(DIR, 'scene.html'));
  await page.evaluate(() => window.ready);
  if (errors.length) throw new Error(errors.join('\n'));

  if (preview) {
    fs.mkdirSync(path.join(DIR, 'preview'), { recursive: true });
    for (const t of [1.2, 2.9, 4.6, 6.8, 8.5, 11.2, 13.6, 15.6]) {
      await page.evaluate(t => window.render(t), t);
      await page.screenshot({ path: path.join(DIR, 'preview', `t${t}.png`) });
    }
    await browser.close();
    return;
  }

  const music = path.join(DIR, 'musiqa.wav');
  const args = ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', path.join(DIR, 'ovoz.mp3')];
  if (fs.existsSync(music)) args.push('-i', music);
  args.push('-filter_complex', fs.existsSync(music)
      ? '[1:a]adelay=150|150,volume=1.0[v];[2:a]volume=0.22[m];[v][m]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[a]'
      : '[1:a]adelay=150|150[a]',
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-t', String(DURATION), '-movflags', '+faststart',
    path.join(DIR, 'dibo-reklama.mp4'));
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'inherit'] });

  const frames = Math.round(DURATION * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 60 === 0) process.stdout.write(`${f}/${frames}\n`);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c ? rej(new Error('ffmpeg ' + c)) : res()));
  await browser.close();
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('Tayyor: dibo-reklama.mp4');
})().catch(e => { console.error(e); process.exit(1); });

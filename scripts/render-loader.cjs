// Run with NODE_PATH pointing to temporary installs of @resvg/resvg-js and ffmpeg-static.
const { Resvg } = require('@resvg/resvg-js')
const ffmpeg = require('ffmpeg-static')
const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cokolend-film-'))
const fps = 24, duration = 4
function frame(t) {
 const phase = t / duration * Math.PI * 2
 const sweep = Math.sin(phase) * 24
 const tilt = Math.sin(phase) * 3
 const dots = Array.from({ length: 15 }, (_, i) => {
  const angle = i / 15 * Math.PI * 2 + phase
  const x = 320 + 106 * Math.cos(angle), y = 235 + 27 * Math.sin(angle)
  return { x, y }
 }).sort((a,b) => a.y-b.y).map(({x,y}) => `<path d="M${x-5} ${y+2}q-2-8 5-12q8 6 5 12q-5 5-10 0" fill="#fff5e2" stroke="#d9b891" stroke-width="1.2"/>`).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 640 440">
 <defs><radialGradient id="bg"><stop stop-color="#f5e9d5"/><stop offset="1" stop-color="#faf7f0"/></radialGradient><linearGradient id="icing" x2="0" y2="1"><stop stop-color="#fff5e4"/><stop offset="1" stop-color="#e8d0ae"/></linearGradient><linearGradient id="cake" x2="0" y2="1"><stop stop-color="#6f4335"/><stop offset="1" stop-color="#3f2922"/></linearGradient><linearGradient id="skin" x2="1" y2="1"><stop stop-color="#edc3a0"/><stop offset="1" stop-color="#c78b68"/></linearGradient></defs>
 <ellipse cx="320" cy="370" rx="160" ry="12" fill="#4b2f21" opacity=".08"/>
 <path d="M310 323h20v37l42 9q5 8-52 8t-52-8l42-9z" fill="#b59a61"/><ellipse cx="320" cy="321" rx="145" ry="28" fill="#b59a61"/><ellipse cx="320" cy="316" rx="145" ry="28" fill="#dccba5"/>
 <path d="M201 235v67c0 38 238 38 238 0v-67" fill="url(#cake)"/>
 <path d="M202 259q118 40 236 0v14q-118 40-236 0z" fill="#d6b38c"/><path d="M202 287q118 40 236 0v8q-118 40-236 0z" fill="#d6b38c"/>
 <path d="M200 235q0 35 240 0v27q-12 18-23 2q-10-18-19 1t-20 2q-10-15-20 6t-22-2q-9-16-20 4t-23-2q-10-18-20-1t-21-7q-7-16-19-3t-23-3z" fill="url(#icing)"/>
 <ellipse cx="320" cy="235" rx="120" ry="35" fill="#f7e6c9" stroke="#dcc5a1" stroke-width="2"/><ellipse cx="320" cy="235" rx="86" ry="23" fill="none" stroke="#e3c8a5" stroke-width="1.5"/>
 ${dots}
 <g transform="translate(${sweep} 0) rotate(${tilt} 363 169)">
 <path d="M553 73l-85 16-38 42 26 23 57-31 55-10" fill="#eee4d4" stroke="#d6c7b2" stroke-width="2"/><path d="M469 94l-20-5-25 10-23 20 8 29 18 7 18-21 19-18z" fill="url(#skin)" stroke="#ad7657" stroke-width="1.5"/>
 <path d="M402 115q-30 3-43 28l-18 72 24-13 55-55z" fill="#f8f0df" stroke="#ba9b72" stroke-width="2"/><path d="M342 208l-7 22 15-17z" fill="#9e8b70"/><path d="M417 105q-16-7-28 8l-10 17q-3 12 8 12l16-15 16-1" fill="url(#skin)" stroke="#ad7657" stroke-width="1.5"/><path d="M428 128l-15 17m23-9-14 17" fill="none" stroke="#b58060" stroke-width="2"/>
 </g>
 <g transform="translate(${Math.sin(phase)*7} 0)"><path d="M76 304l80-11 37 20-9 30-66 3-42-5" fill="#eee4d4" stroke="#d6c7b2" stroke-width="2"/><path d="M157 297q22-18 38-14l26 8q11 5 4 12l-24-2 15 9 31 1q15 0 12 10l-32 11-36 5-28-9z" fill="url(#skin)" stroke="#ad7657" stroke-width="1.5"/><path d="M189 312l28 8 28-2m-57 2 26 8" fill="none" stroke="#b58060" stroke-width="1.5"/></g>
 <g fill="#b39457" opacity=".7"><path d="M${140+Math.sin(phase)*4} 160l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M496 242l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>
 </svg>`
}
for(let n=0;n<fps*duration;n++) fs.writeFileSync(path.join(dir,`${String(n).padStart(4,'0')}.png`),new Resvg(frame(n/fps), { font: { loadSystemFonts: false } }).render().asPng())
const result=spawnSync(ffmpeg,['-y','-framerate',String(fps),'-i',path.join(dir,'%04d.png'),'-c:v','libvpx-vp9','-pix_fmt','yuva420p','-b:v','0','-crf','30','-auto-alt-ref','0','-an','public/video/cake-making.webm'],{encoding:'utf8'})
if(result.status!==0) throw new Error(result.stderr)
fs.writeFileSync('public/images/cake-making-poster.svg',frame(0))
// Browser-native animation avoids video alpha-decoder differences on phones.
const animated = frame(0)
 .replace('<g transform="translate(0 0) rotate(0 363 169)">', '<g><animateTransform attributeName="transform" type="translate" values="0 0;24 0;0 0;-24 0;0 0" dur="4s" repeatCount="indefinite"/>')
 .replace('<g transform="translate(0 0)">', '<g><animateTransform attributeName="transform" type="translate" values="0 0;7 0;0 0;-7 0;0 0" dur="4s" repeatCount="indefinite"/>')
fs.writeFileSync('public/images/cake-making-animated.svg', animated)
console.log('Rendered transparent video, animated SVG, and static poster.')

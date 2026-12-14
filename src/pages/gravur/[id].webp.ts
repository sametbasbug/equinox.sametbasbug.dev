import type { APIRoute } from "astro";
import sharp from "sharp";
import { gates, type Gate } from "../../data/equinox";

// Her ürün için dokulu bir gravür. Geometri ve gren build sırasında
// üretilir; tarayıcıda çizim döngüsü veya filtre çalışmaz.
export function getStaticPaths() {
  return gates.map((gate) => ({ params: { id: gate.id }, props: { gate } }));
}

const repeat = (count: number, item: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => item(i)).join("");

const disc = (x: number, y: number, r: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

const gold = "#fff3ca";
const ink = "#090a15";
const light = "url(#light)";

function vignette(id: string) {
  switch (id) {
    case "blog":
      return `${disc(400, 201, 138, light)}
        ${[-1, 1].map(sign => `<g transform="translate(400 366) scale(${sign} 1)">
          ${repeat(20, n => `<path d="M0 0 Q${52+n*2} ${-124+n*4} ${128+n*8} ${-225+n*10} l-10 128 Q120 3 0 72Z"
             fill="url(#shade)" stroke="${gold}" stroke-width="1.4"/>`)}
        </g>`).join("")}`;
    case "haber":
      return `${repeat(10, n => `<path d="M110 ${210+n*14}h580" stroke="${gold}" opacity=".4"/>`)}
        ${repeat(7, n => `<g transform="translate(${400+(n-3)*61} 260)">
          <path d="M-25 175v${-120-n*37}l50-25V175Z" fill="url(#shade)" stroke="${gold}"/>
          ${repeat(n * 3 + 6, m => `<path d="M-16 ${80+m*10-n*36}h34" stroke="${gold}" opacity=".42"/>`)}
        </g>`)}
        ${disc(260, 123, 59, gold)}`;
    case "orbit":
      return `${disc(400, 242, 149, light)}
        <g transform="rotate(-25 400 242)" fill="none" stroke="${gold}">
        ${repeat(29, i => `<path d="M${131-i*2} 242a${269+i*2} ${42+i} 0 0 1 ${118+i*2} -${35+i}
           M551 ${207-i}A${269+i*2} ${42+i} 0 0 1 ${669+i*2} 242
           a${269+i*2} ${42+i} 0 0 1 -${538+i*4} 0" opacity="${i%4 ? .34 : .86}"/>`)}
        </g>${disc(209, 124, 15, gold)}${disc(629, 296, 8, gold)}`;
    case "mcp":
      return `<g transform="rotate(-28 400 223)">
        ${repeat(2, n => `<g transform="rotate(${n*180} 400 223)">
          ${repeat(12, i => `<path d="M392 ${111+i*5}H276a${112-i*5} ${112-i*5} 0 0 0 0 ${224-i*10}H392" stroke="${gold}" fill="none" />`)}
          ${disc(279, 223, 34, light)}
        </g>`)}
        <path d="M280 223H520" stroke="${gold}" stroke-width="3"/>
        ${disc(400,223,13,gold)}
      </g>`;
    case "local":
      return `${repeat(8,n => `<rect x="${208+n*11}" y="${75+n*8}" width="${384-n*22}" height="${300-n*16}" rx="8" stroke="${gold}" fill="url(#shade)"/>`)}
        <path d="M344 184l42 42-42 42m60 0h55" fill="none" stroke="${gold}" stroke-width="14"/>`;
    case "capture":
      return `${disc(400, 225, 144, light)}
        ${repeat(4, n => `<path d="M305 65h-83v78" transform="rotate(${n * 90} 400 225)" fill="none" stroke="${gold}" stroke-width="6"/>`)}
        ${repeat(9, n => `<path d="M400 226L${562+n*7} 385" stroke="${gold}" opacity=".35"/>`)}
        <path d="M400 225l130 67-59 11-18 63Z" fill="${ink}" stroke="${gold}" stroke-width="2"/>`;
    case "rota":
      return `${disc(490, 215, 152, light)}
        <path d="M115 368Q66 280 243 215T437 131T564 95T706 110" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="3 6"/>
        ${[[140,280],[244,215],[371,168],[435,131],[532,98],[646,82]].map(([x,y]) =>
          `${disc(x,y,10,gold)}${disc(x,y,5,ink)}`).join("")}
        <path d="M198 330l70-145 77 60h78l78-60 71 145q-128 130-374 0" fill="url(#shade)" stroke="${gold}" stroke-width="2"/>
        <path d="M293 290v25M460 290v25" stroke="${gold}" stroke-width="10" stroke-linecap="round"/>`;
    case "play":
      return `${disc(535, 147, 107, light)}
        <g stroke="${gold}" stroke-width=".9">
          ${repeat(22, n => {
            const x = 49 + n * 32;
            const y = 228 - (n * 41 % 116);
            const w = 20 + (n * 7 % 17);
            return `<path d="M${x} 321V${y}h${w}v${321-y}Z" fill="url(#shade)" opacity=".78"/>
              ${repeat(4, m => `<path d="M${x+5} ${y+13+m*15}h${w-10}" opacity="${(n+m)%3 ? .28 : .65}"/>`)}`;
          })}
        </g>
        <g transform="rotate(-8 400 270)" stroke="${gold}" stroke-width="1.6">
          <path d="M68 288h664v23H68Z" fill="url(#shade)"/>
          ${repeat(6, n => `<path d="M${117+n*110} 311v108h21V311Z" fill="url(#shade)" opacity=".84"/>`)}
          <path d="M74 296h650m-650 7h650" opacity=".52"/>
          <path d="M172 285v-38q0-15 17-15h336q39 0 73 36l12 17Z" fill="${ink}" stroke-width="2.4"/>
          <path d="M527 239h13q25 5 47 28h-46Z" fill="url(#light)"/>
          ${repeat(8, n => `<rect x="${191+n*40}" y="242" width="27" height="16" rx="2" fill="url(#light)" opacity="${n%3 === 0 ? .65 : .92}"/>`)}
          <path d="M172 274h422" opacity=".58"/>
          ${disc(594, 278, 4, gold)}
          <path d="M609 274l101-22m-101 27 101 4" opacity=".37"/>
        </g>`;
    case "atlas":
      return `<g transform="rotate(22 400 235)" fill="none" stroke="${gold}">
        ${disc(400,235,167,"url(#shade)")}
        ${repeat(11, n => `<ellipse cx="400" cy="235" rx="${17+n*15}" ry="167"/>
          <ellipse cx="400" cy="235" ry="${17+n*15}" rx="167"/>`)}
        ${disc(505,105,12,gold)}${disc(290,255,7,gold)}
      </g>`;
    default:
      return `${disc(400, 258, 179, light)}
        <path d="M366 402V186l68-28v244Z" fill="${ink}"/>
        <path d="M365 186h69" stroke="${ink}" />
        <path d="M371 399V192l62-29v236Z" fill="url(#shade)"/>
        ${repeat(16, n => `<path d="M${367-n*n*.52} ${364+n**1.55*1.5}h${66+n*n*1.04}" stroke="${gold}" stroke-width="${1+n*.22}"/>`)}`;
  }
}

export const GET: APIRoute = async ({ props }) => {
  const { id, hue } = props.gate as Gate;
  let seed = Array.from(id).reduce((n,c) => Math.imul(n,31) + c.charCodeAt(0), 1);
  const rand = () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) >>> 0) / 4294967296;
  const tone = (brightness: number, offset = 0) =>
    `hsl(${(hue + offset + 332) % 360},65%,${brightness}%)`;
  const sky = tone(63);
  const horizon = tone(28,-22);
  const ridge = (i: number) => {
    const phase = rand()*6;
    const pts = repeat(401, n => {
      const x = n*2;
      const y = 354 + i*18 - Math.abs(400-x) * (.22 - i*.022)
        + Math.sin(phase+n*.021)*22 + Math.sin(phase+n*.044)*16 + Math.sin(n*.2)*4 + rand()*8;
      return `${x},${Math.round(y)} `;
    });
    return `<polygon points="0,760 ${pts} 800,760" fill="${tone(32-i*5,-i*6)}" />`;
  };
  const source = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="980" viewBox="0 0 800 700">
    <defs>
      <radialGradient id="sky" cx="50%" cy="52%" r="66%">
        <stop stop-color="${gold}"/><stop offset=".28" stop-color="${sky}"/>
        <stop offset=".6" stop-color="${horizon}"/><stop offset="1" stop-color="${ink}"/>
      </radialGradient>
      <linearGradient id="light" x1="0" y1="0" x2=".2" y2="1">
        <stop stop-color="#fffde3"/><stop offset=".5" stop-color="${gold}"/><stop offset="1" stop-color="${sky}"/>
      </linearGradient>
      <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="${ink}"/><stop offset="1" stop-color="${horizon}"/>
      </linearGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#0f0b1a" stop-opacity="0"/><stop offset="1" stop-color="${ink}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="700" fill="url(#sky)"/>
    <g fill="none" stroke="${gold}">
      ${repeat(24,n=>`<circle cx="400" cy="240" r="${193+n**1.56*2.8}" opacity="${n%6?.17:.5}"/>`)}
    </g>
    ${repeat(480,()=>disc(Math.round(rand()*800),Math.round(rand()*386),rand()**6*1.25+.28,gold))}
    ${repeat(4, ridge)}
    ${vignette(id)}
    ${ridge(4)}${ridge(5)}
    <rect y="381" width="800" height="320" fill="url(#fade)"/>
  </svg>`;
  const { data, info } = await sharp(Buffer.from(source)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    const grain = (rand() - .5) * 12;
    for (let c = i; c < i + 3; c++) data[c] = Math.max(0, Math.min(255, data[c] + grain));
  }
  const print = await sharp(data, {raw: info}).webp({quality: 76}).toBuffer();
  return new Response(new Uint8Array(print), {headers: {"Content-Type": "image/webp"}});
};

import type { APIRoute } from "astro";
import sharp from "sharp";

// Each panorama uses independently moving planes. Their fine detail is
// generated once, at build time, rather than drawn in each animation frame.
const planes = ["atmosphere", "summits", "valley", "sea", "headland"];
export function getStaticPaths() {
  return planes.map((scene) => ({ params: { scene } }));
}

export const GET: APIRoute = async ({ params }) => {
  let seed = 2223;
  const rand = () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) >>> 0) / 4294967296;
  const repeat = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const width = 1920, height = 700;
  const f = (n: number) => n.toFixed(1);
  // Interpolate a profile, then carve crests and ledges at different scales.
  const ridge = (profile: number[], fill: string, relief = 1, trees = 0) => {
    const lattices = [12, 28, 57, 146, 333, 768, 1920]
      .map(count => Array.from({ length: count + 1 }, () => rand() - .5));
    const sample = (values: number[], t: number) => {
      const x = t * (values.length - 1), k = Math.floor(x);
      return values[k] + ((values[k+1] ?? values[k]) - values[k]) * (x-k);
    };
    const line = repeat(width + 1, x => {
      const t = x / width;
      const y = sample(profile, t) + relief * lattices.reduce((v, layer, i) =>
        v + sample(layer, t) * 72 * .58 ** i, 0);
      if (trees && rand() < .29) {
        const tree = (rand() ** 2 * .8 + .2) * trees;
        return `L${x} ${f(y)}l1 -${f(tree)} 1 ${f(tree)}`;
      }
      return `L${x} ${f(y)}`;
    });
    return `<path fill="${fill}" d="M0 700${line}V700Z"/>`;
  };
  const rect = (y: number, fill: string) => `<rect x="0" y="${y}" width="1920" height="700" fill="${fill}"/>`;
  const grad = (name:string, stops:string[], start=0, end=height) =>
    `<linearGradient id="${name}" gradientUnits="userSpaceOnUse" x1="0" y1="${start}" x2="0" y2="${end}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  const mist = (x: number, y: number, color: string) =>
    `<radialGradient id="glow" cx="${x}" cy="${y}" r="55%"><stop stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  let source = "";
  switch (params.scene) {
    case "atmosphere":
      source = repeat(2300, () => {
        const x = rand() * width, y = rand() * height, r = .3 + rand()**12 * 1.8;
        return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff5df" opacity="${f(rand()*.7+.2)}"/>`;
      });
      break;
    case "summits":
      source = `<defs>
        ${grad("far",["#b76b7a","#ffba85"],295,490)}
        ${grad("near",["#5a314c","#ea8b70","#ffd794"],290,600)}
        ${mist(.5,.67,"#fff2ba")}
      </defs>
        ${ridge([280,256,336,282,343,391,370,431,361,393,350,279,290,225,302], "url(#far)",1.25)}
        ${ridge([296,283,392,351,385,438,406,497,427,399,376,318,343,315,240], "url(#near)",1.17)}
        ${rect(0,"url(#glow)")}`;
      break;
    case "valley":
      source = `<defs>
        ${grad("crest",["#512c48","#cb6961","#ffcd91"],330,596)}
        ${grad("trail",["#241b33","#8d4352","#ffbb7f"],420,700)}
      </defs>
        ${ridge([335,390,427,445,518,546,440,409,372,318], "url(#crest)",.74,6)}
        ${ridge([420,417,526,523,579,626,582,513,479,458,399], "url(#trail)",.68,14)}`;
      break;
    case "sea": {
      const water = 374;
      source = `<defs>
        ${grad("cliff",["#d97768","#fc985f"],280,380)}
        ${grad("depth",["#ffad6c","#b76061","#673750","#251d36","#090b12"],water,700)}
        ${mist(.39,.01,"#fff5be")}
      </defs>
      ${ridge([235,248,316,338,354,366,331,335,345,279,290,209,252],"url(#cliff)",.76)}
      ${ridge([268,340,355,363,382,369,347,355,330,310,305,296],"#cf6b62",.46)}
      ${rect(water,"url(#depth)")}
      ${rect(water,"url(#glow)")}
      ${repeat(6800, () => {
        const x = rand() * width, t = rand(), y = water + t*t*(height-water);
        const bright = rand()<.3;
        const len = (1+rand()**2*30)*(.35+t);
        return `<path d="M${f(x)} ${f(y)}h${f(len)}" stroke="${bright?"#ffc683":"#26172b"}" stroke-width="${f(.4+t)}" opacity="${f(rand()*.25)}"/>`;
      })}
      ${repeat(690, () => {
        const t = rand(), y = water + t*t*(height-water);
        const x = width*.39 + (rand()+rand()+rand()-1.5) * (60 + t*93);
        return `<path d="M${f(x)} ${f(y)}h${f(3+rand()*38)}" stroke="#fff3b9" stroke-width="${f(.4+t*1.7)}" opacity="${f((1-t*.86)*rand())}"/>`;
      })}`;
      break;
    }
    case "headland":
      source = `${ridge([382,412,427,488,590,680,690,560,536,474,397,373,369,320,320],"#532d47",.5,3)}
        ${ridge([409,438,490,497,572,655,746,677,585,445,416,376,389,377,369,336],"#261931",.6,5)}
        ${ridge([507,523,557,608,617,708,724,557,479,385,367,393,428,394],"#120f20",.41,5)}
        ${ridge([533,620,660,733,663,542,470,474,433],"#08090e",.55,10)}`;
      break;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${source}</svg>`;
  const { data, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  for (let i=0; i<data.length; i+=4) {
    if (!data[i+3]) continue;
    const grain = (rand()-.5)*12;
    for(let j=0; j<3; j++) data[i+j]=Math.min(255,Math.max(0,data[i+j]+grain));
  }
  const webp = await sharp(data,{raw:info}).webp({quality:78}).toBuffer();
  return new Response(new Uint8Array(webp), {headers:{"Content-Type":"image/webp"}});
};

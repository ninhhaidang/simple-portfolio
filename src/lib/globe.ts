import { LAND } from "./land-mask";

// An ASCII Earth seen from space: it spins, a sun-synchronous satellite orbits it,
// and the strip the satellite has imaged (its swath) stays highlighted behind it.

export const COLS = 56;
export const ROWS = 35;
const R = 14; // globe radius in rows
const ASPECT = 0.6; // monospace glyph width / line height
const VIEW_LAT = (15 * Math.PI) / 180; // camera sits above 15°N so the north tilts toward us
const HOME = { lat: 21.03, lon: 105.85 }; // Hanoi, centred at t = 0
const DAY = 30; // seconds per Earth turn
const ORBIT = 8; // seconds per orbit
const INCLINATION = (98 * Math.PI) / 180;
const SAT_R = 1.18;
const SWATH = Math.cos((6 * Math.PI) / 180); // half-width, exaggerated so it shows at this size
const TRAIL = 0.75; // orbits of swath kept on screen
const SAT = "=[]=";

const LAND_RAMP = "+*#%@@";
const OCEAN_RAMP = "..::";
const LIGHT = norm([-0.4, 0.35, 0.85]);

/** What each cell is, for colouring: space, ocean, land, swath, satellite, home. */
export type Kind = " " | "o" | "l" | "s" | "x" | "h";

function norm([x, y, z]: number[]) {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
}

const rad = (d: number) => (d * Math.PI) / 180;

export function isLand(lat: number, lon: number) {
  const r = Math.min(89, Math.floor((90 - lat) / 2));
  const c = (((Math.floor((lon + 180) / 2) % 180) + 180) % 180);
  return ((parseInt(LAND[r][c >> 2], 16) >> (3 - (c & 3))) & 1) === 1;
}

// Longitude at the centre of the view; Earth turns east, so it decreases.
const centreLon = (t: number) => rad(HOME.lon) - (2 * Math.PI * t) / DAY;

// Satellite position in the camera frame before tilt (fixed to the stars, not the Earth).
function satellite(t: number) {
  const u = (2 * Math.PI * t) / ORBIT;
  const node = 0.4; // where the orbit crosses the equator, relative to the camera
  const n = [Math.sin(node), 0, Math.cos(node)];
  const e = [Math.cos(node), 0, -Math.sin(node)];
  const ci = Math.cos(INCLINATION), si = Math.sin(INCLINATION);
  return [
    Math.cos(u) * n[0] + Math.sin(u) * ci * e[0],
    Math.sin(u) * si,
    Math.cos(u) * n[2] + Math.sin(u) * ci * e[2],
  ];
}

// Camera frame → screen: tilt about x, then scale to cells.
function project([x, y, z]: number[], r = 1) {
  const yv = y * Math.cos(VIEW_LAT) - z * Math.sin(VIEW_LAT);
  const zv = y * Math.sin(VIEW_LAT) + z * Math.cos(VIEW_LAT);
  return {
    col: Math.floor(COLS / 2 + (x * r * R) / ASPECT),
    row: Math.floor(ROWS / 2 - yv * r * R),
    // Hidden when on the far side and inside the disc.
    visible: zv > 0 || Math.hypot(x, yv) * r > 1,
    z: zv,
  };
}

// Earth-fixed unit vector for a camera-frame direction at time t.
function toEarth([x, y, z]: number[], t: number) {
  const a = Math.atan2(x, z) + centreLon(t);
  const h = Math.hypot(x, z);
  return [h * Math.sin(a), y, h * Math.cos(a)];
}

export function frame(t: number): { text: string[]; kind: Kind[][] } {
  const trail = Array.from({ length: 48 }, (_, k) => toEarth(satellite(t - (k / 48) * TRAIL * ORBIT), t - (k / 48) * TRAIL * ORBIT));
  const lon0 = centreLon(t);
  const text: string[][] = [];
  const kind: Kind[][] = [];

  for (let r = 0; r < ROWS; r++) {
    text.push([]);
    kind.push([]);
    for (let c = 0; c < COLS; c++) {
      const x = ((c + 0.5 - COLS / 2) * ASPECT) / R;
      const y = (ROWS / 2 - r - 0.5) / R;
      const d = x * x + y * y;
      if (d > 1) {
        text[r].push(" ");
        kind[r].push(" ");
        continue;
      }
      const z = Math.sqrt(1 - d);
      // Undo the camera tilt to get the point on the globe.
      const Y = y * Math.cos(VIEW_LAT) + z * Math.sin(VIEW_LAT);
      const Z = -y * Math.sin(VIEW_LAT) + z * Math.cos(VIEW_LAT);
      const lat = Math.asin(Y);
      const lon = Math.atan2(x, Z) + lon0;
      const shade = Math.min(Math.max((x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2] + 0.35) / 1.35, 0), 0.999);
      const land = isLand((lat * 180) / Math.PI, (lon * 180) / Math.PI);
      const p = [Math.cos(lat) * Math.sin(lon), Y, Math.cos(lat) * Math.cos(lon)];
      const swath = trail.some((q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2] > SWATH);
      const ramp = land ? LAND_RAMP : OCEAN_RAMP;
      // The swath is lit by the sensor, so it never drops into the night side's blank.
      text[r].push(ramp[Math.floor((swath ? Math.max(shade, 0.5) : shade) * ramp.length)]);
      kind[r].push(swath ? "s" : land ? "l" : "o");
    }
  }

  const put = (s: string, col: number, row: number, k: Kind) => {
    for (let i = 0; i < s.length; i++) {
      const cc = col + i;
      if (row >= 0 && row < ROWS && cc >= 0 && cc < COLS) {
        text[row][cc] = s[i];
        kind[row][cc] = k;
      }
    }
  };

  const home = rad(HOME.lon) - lon0;
  const hp = project([Math.cos(rad(HOME.lat)) * Math.sin(home), Math.sin(rad(HOME.lat)), Math.cos(rad(HOME.lat)) * Math.cos(home)]);
  // Hidden near the limb too, where it would sit on the globe's outline.
  if (hp.z > 0.15) put("@", hp.col, hp.row, "h");

  const sp = project(satellite(t), SAT_R);
  if (sp.visible) put(SAT, sp.col - 1, sp.row, "x");

  return { text: text.map((row) => row.join("")), kind };
}

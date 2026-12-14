import { LAND, VIETNAM } from "./land-mask";

// An ASCII Earth seen from space: it spins, a sun-synchronous satellite orbits it,
// and the strip the satellite has imaged (its swath) stays highlighted behind it.

export const COLS = 64;
export const ROWS = 40;
const R = 16; // globe radius in rows
const ASPECT = 0.6; // monospace glyph width / line height
const VIEW_LAT = (15 * Math.PI) / 180; // camera sits above 15°N so the north tilts toward us
const HOME = { lat: 21.03, lon: 105.85 }; // Hanoi, centred at t = 0
// Vietnam's archipelagos, which Natural Earth leaves out of Vietnam: [lat, lon, half-height, half-width] in degrees.
const ISLANDS = [
  [16.5, 112, 1, 1], // Hoàng Sa
  [9.5, 113.75, 2.5, 2.25], // Trường Sa
];
const DAY = 30; // seconds per Earth turn
const ORBIT = 8; // seconds per orbit
const INCLINATION = (98 * Math.PI) / 180;
const SAT_R = 1.18;
const SWATH = Math.cos((6 * Math.PI) / 180); // half-width, exaggerated so it shows at this size
const TRAIL = 0.75; // orbits of swath kept on screen
const SAT = "=[]=";

// Land glyphs by how much of the cell is land, so a coast slides through them instead of popping a whole cell.
const LAND_RAMP = ".+*%@";
const OCEAN_GLYPH = ":";
const SUB = 3; // land is sampled SUB × SUB times per cell; odd, so one sample sits at the centre

/** What each cell is, for colouring: space, ocean, land, ice, Vietnam, swath, satellite, home. */
export type Kind = " " | "o" | "l" | "i" | "v" | "s" | "x" | "h";

const rad = (d: number) => (d * Math.PI) / 180;

// The hex mask unpacked once to a byte per 1° cell: isLand runs nine times per cell, every frame.
const MASK = Uint8Array.from({ length: 180 * 360 }, (_, i) => (parseInt(LAND[Math.floor(i / 360)][(i % 360) >> 2], 16) >> (3 - (i & 3))) & 1);

export function isLand(lat: number, lon: number) {
  const r = Math.min(179, Math.floor(90 - lat));
  const c = ((Math.floor(lon + 180) % 360) + 360) % 360;
  return MASK[r * 360 + c] === 1;
}

// Vietnam: its own 0.25° mask, plus boxes around its archipelagos.
export function isVietnam(lat: number, lon: number) {
  lon = ((((lon + 180) % 360) + 360) % 360) - 180;
  if (ISLANDS.some(([la, lo, h, w]) => Math.abs(lat - la) <= h && Math.abs(lon - lo) <= w)) return true;
  const r = Math.floor((24 - lat) * 4);
  const c = Math.floor((lon - 102) * 4);
  return r >= 0 && r < 64 && c >= 0 && c < 32 && ((parseInt(VIETNAM[r][c >> 2], 16) >> (3 - (c & 3))) & 1) === 1;
}

// Ice caps: the poles, and Greenland as a box with Iceland (its south-east corner) cut out.
// shortcut: a box, not an ice mask; rasterize Natural Earth's glaciated areas if it ever has to be exact.
export function isIce(lat: number, lon: number) {
  lon = ((((lon + 180) % 360) + 360) % 360) - 180;
  return lat < -60 || lat > 75 || (lat > 60 && lon > -75 && lon < -12 && !(lat < 67 && lon > -30));
}

const deg = (r: number) => (r * 180) / Math.PI;
const COS_VIEW = Math.cos(VIEW_LAT);
const SIN_VIEW = Math.sin(VIEW_LAT);

// The globe point (radians) under screen position (x, y), in globe radii; null off the disc.
function pointAt(x: number, y: number, lon0: number) {
  const d = x * x + y * y;
  if (d > 1) return null;
  const z = Math.sqrt(1 - d);
  // Undo the camera tilt to get the point on the globe.
  const Y = y * COS_VIEW + z * SIN_VIEW;
  const Z = -y * SIN_VIEW + z * COS_VIEW;
  return { lat: Math.asin(Y), lon: Math.atan2(x, Z) + lon0 };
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
      const centre = pointAt(x, y, lon0);
      if (!centre) {
        text[r].push(" ");
        kind[r].push(" ");
        continue;
      }
      let land = 0;
      let vn = 0;
      let samples = 0;
      for (let i = 0; i < SUB; i++) {
        for (let j = 0; j < SUB; j++) {
          const s = pointAt(x + (((i + 0.5) / SUB - 0.5) * ASPECT) / R, y + ((j + 0.5) / SUB - 0.5) / R, lon0);
          if (!s) continue;
          samples++;
          if (!isLand(deg(s.lat), deg(s.lon))) continue;
          land++;
          if (isVietnam(deg(s.lat), deg(s.lon))) vn++;
        }
      }
      const cover = land / samples;
      const { lat, lon } = centre;
      const p = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
      const swath = trail.some((q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2] > SWATH);
      text[r].push(cover > 0 ? LAND_RAMP[Math.ceil(cover * LAND_RAMP.length) - 1] : OCEAN_GLYPH);
      // A third of the land will do: Vietnam is often narrower than a cell.
      const vietnam = vn > 0 && vn * 3 >= land;
      kind[r].push(vietnam ? "v" : swath ? "s" : cover === 0 ? "o" : isIce(deg(lat), deg(lon)) ? "i" : "l");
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

  const onScreen = (lat: number, lon: number) => {
    const a = rad(lon) - lon0;
    return project([Math.cos(rad(lat)) * Math.sin(a), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(a)]);
  };
  // Markers hide near the limb too, where they would sit on the globe's outline.
  for (const [lat, lon] of ISLANDS) {
    const ip = onScreen(lat, lon);
    if (ip.z > 0.15) put("*", ip.col, ip.row, "v");
  }
  const hp = onScreen(HOME.lat, HOME.lon);
  if (hp.z > 0.15) put("@", hp.col, hp.row, "h");

  const sp = project(satellite(t), SAT_R);
  if (sp.visible) put(SAT, sp.col - 1, sp.row, "x");

  return { text: text.map((row) => row.join("")), kind };
}

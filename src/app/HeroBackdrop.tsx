import styles from "./HeroBackdrop.module.css";

type Point = [lon: number, lat: number];

// Simplified coastlines: only accurate enough for a dotted globe.
const land: Point[][] = [
  [[-168,66],[-156,71],[-125,70],[-110,68],[-95,72],[-82,73],[-80,63],[-94,60],[-92,57],[-82,55],[-79,51],[-77,60],[-70,62],[-64,59],[-56,52],[-60,47],[-66,44],[-70,43],[-74,40],[-76,35],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,21],[-94,18],[-90,21],[-87,21],[-88,16],[-83,14],[-83,9],[-78,8],[-85,10],[-95,16],[-105,20],[-110,27],[-115,31],[-121,35],[-124,42],[-124,48],[-135,58],[-150,60],[-165,60]],
  [[-78,8],[-72,12],[-62,10],[-52,5],[-50,0],[-44,-2],[-35,-6],[-39,-14],[-41,-22],[-48,-26],[-53,-33],[-58,-38],[-65,-42],[-66,-48],[-69,-54],[-74,-50],[-73,-38],[-70,-18],[-76,-14],[-81,-5],[-79,2]],
  [[-6,35],[10,37],[11,33],[20,31],[32,31],[37,21],[43,12],[51,12],[42,-1],[39,-6],[40,-15],[35,-22],[32,-29],[26,-34],[18,-34],[12,-17],[13,-6],[9,1],[9,4],[4,6],[-4,5],[-8,4],[-13,8],[-17,14],[-17,21],[-10,30]],
  [[-9,37],[-9,43],[-2,43],[-4,48],[4,52],[8,54],[8,57],[11,56],[12,54],[20,55],[24,59],[29,60],[22,61],[25,65],[21,65],[17,61],[18,57],[13,55],[11,59],[6,58],[5,62],[14,68],[25,71],[40,67],[60,69],[90,73],[90,30],[70,22],[57,25],[50,30],[48,29],[56,25],[59,22],[52,16],[43,13],[35,28],[35,36],[27,37],[26,40],[23,37],[19,42],[13,45],[18,40],[16,38],[12,42],[8,44],[3,42],[0,38],[-5,36]],
  [[-5,50],[1,51],[0,54],[-3,58],[-6,58],[-4,54]],
  [[-10,52],[-6,52],[-6,55],[-9,54]],
  [[-45,60],[-40,65],[-22,70],[-20,80],[-40,83],[-60,81],[-70,77],[-55,70],[-52,65]],
  [[44,-25],[47,-25],[50,-15],[44,-17]],
  [[-24,65],[-14,64],[-15,66],[-22,66]],
  [[-84,22],[-75,20],[-76,21],[-82,23]],
];

const isLand = ([lon, lat]: Point) =>
  land.some((shape) =>
    shape.reduce((inside, [x1, y1], i) => {
      const [x2, y2] = shape[(i + 1) % shape.length];
      const crosses = y1 > lat !== y2 > lat && lon < ((x2 - x1) * (lat - y1)) / (y2 - y1) + x1;
      return crosses ? !inside : inside;
    }, false),
  );

const RADIUS = 500;
const CENTRE: Point = [-32, 22];
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** Orthographic projection; z is negative on the far side of the globe. */
const project = ([lon, lat]: Point) => {
  const [l, p, p0] = [rad(lon - CENTRE[0]), rad(lat), rad(CENTRE[1])];
  return {
    x: RADIUS * Math.cos(p) * Math.sin(l),
    y: -RADIUS * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)),
    z: Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l),
  };
};

let landDots = "";
let seaDots = "";
for (let lat = -78; lat <= 82; lat += 2.2) {
  const step = 2.2 / Math.cos(rad(lat));
  for (let lon = -125; lon < 62; lon += step) {
    const { x, y, z } = project([lon, lat]);
    if (z < 0.04) continue;
    const dot = `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
    if (isLand([lon, lat])) landDots += dot;
    else seaDots += dot;
  }
}

const places = [
  { name: "Ilesha", note: "The 1930 revival", ...project([4.74, 7.62]) },
  { name: "Chicago", note: "Miracle Centre", ...project([-87.55, 41.75]) },
];
const [from, to] = places;

/** Dotted globe beside the headline, with one line from the 1930 revival to Chicago. */
export default function HeroBackdrop() {
  return (
    <div className={styles.globe} aria-hidden="true">
      <svg viewBox="-500 -500 1000 1000">
        {[590, 690, 800, 920, 1050].map((r) => (
          <circle key={r} cy="-60" r={r} className={styles.ring} />
        ))}
        <circle r="499" className={styles.limb} />
        <path d={seaDots} className={styles.sea} />
        <path d={landDots} className={styles.land} />
        <path
          className={styles.route}
          pathLength={1}
          d={`M${from.x} ${from.y} C${from.x + 13} ${from.y - 316} ${to.x + 469} ${to.y - 131} ${to.x} ${to.y}`}
        />
      </svg>
      {places.map(({ name, note, x, y }) => (
        <span key={name} className={styles.place} style={{ left: `${50 + x / 10}%`, top: `${50 + y / 10}%` }}>
          <b>{name}</b>
          {note}
        </span>
      ))}
    </div>
  );
}

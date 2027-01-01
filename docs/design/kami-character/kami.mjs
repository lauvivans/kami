// Kami, the character, drawn in code: a woman with long wavy hair at a table, having coffee.
// Everything is a flat shape without an outline. See README.md for the character sheet.
export const BACKGROUND = "#fbeedb";
export const TABLE = "#d98c5f";
export const TABLE_Y = 330;
export const INK = "#2e1a24";
const CREAM = "#fff1d6",
  PAPER = "#fffaf0",
  RED = "#e4513c",
  REDD = "#b93a30",
  MUST = "#f3b23c",
  MUSTD = "#d78a2a",
  BLUE = "#3d5b9e",
  BLUED = "#2b4179",
  GREEN = "#3f7f5a",
  GREEND = "#2c5f45",
  SKIN = "#b8643f",
  SKIND = "#934a30",
  COFFEE = "#5a3426",
  LATTE = "#b57a50",
  MILK = "#fff4e2",
  GRAY = "#cfd3d6",
  GRAYD = "#aab1b7";
const HAIR_LIGHT = "#5a3a4e";
// The hair has the same color as the eyes and lines, so a mark tells it apart for recolor().
const HAIR_MARK = 'class="hair"';
// SVG helpers: a filled shape, a round line, and a group moved, turned and scaled.
const el = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
const line = (d, c, w) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const at = (x, y, r, s, d) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${d}</g>`;
let ids = 0;
// A tapered limb through [x, y, width] points, as one smooth shape.
function limb(pts) {
  const p = [pts[0], ...pts, pts.at(-1)],
    out = [];
  for (let i = 1; i < p.length - 2; i++)
    for (let t = 0; t < 1; t += 1 / 16)
      out.push(
        [0, 1, 2].map((k) => {
          const [a, b, c, d] = [p[i - 1][k], p[i][k], p[i + 1][k], p[i + 2][k]];
          return (
            0.5 *
            (2 * b +
              (c - a) * t +
              (2 * a - 5 * b + 4 * c - d) * t * t +
              (3 * b - a - 3 * c + d) * t ** 3)
          );
        })
      );
  out.push(pts.at(-1));
  const side = (m) =>
    out.map(([x, y, w], i) => {
      const a = out[Math.max(0, i - 1)],
        b = out[Math.min(out.length - 1, i + 1)],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return `${(x - (m * (b[1] - a[1]) * w) / 2 / l).toFixed(1)} ${(y + (m * (b[0] - a[0]) * w) / 2 / l).toFixed(1)}`;
    });
  const r0 = pts[0][2] / 2,
    r1 = pts.at(-1)[2] / 2;
  return `M${side(1).join("L")}A${r1} ${r1} 0 0 0 ${side(-1).at(-1)}L${side(-1).reverse().slice(1).join("L")}A${r0} ${r0} 0 0 0 ${side(1)[0]}Z`;
}
// A flat piece of cloth or skin, with what is drawn on it cut to its shape.
const piece = (d, f, on = "") => {
  const id = `c${ids++}`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${el(d, f)}<g clip-path="url(#${id})">${on}</g>`;
};
const mug = (x, y, r, s, c = RED, d = REDD, coffee = true) =>
  at(
    x,
    y,
    r,
    s,
    line("M20 -8C42 -14 42 18 17 14", c, 8) +
      el("M-24 -20H24C24 4 22 16 17 24Q0 28 -17 24C-22 16 -24 4 -24 -20Z", c) +
      el("M8 -20H24C24 4 22 16 17 24Q12 26 6 26 12 6 8 -20Z", d) +
      (coffee
        ? `<ellipse cx="0" cy="-20" rx="24" ry="6" fill="${COFFEE}"/>`
        : "")
  );
const steam = (x, y, s, r = 0, c = INK) =>
  at(
    x,
    y,
    r,
    s,
    line("M0 0C-12 -12 12 -18 0 -36M16 -4C6 -14 26 -22 16 -38", c, 4)
  );

const HEADP =
  "M156 126C154 92 172 74 200 74S246 92 244 126C244 164 226 192 200 192S156 164 156 126Z";
const eyes = {
  closed: line("M172 134Q179 140 187 134M213 134Q220 140 228 134", INK, 3.6),
  open:
    '<ellipse cx="180" cy="135" rx="4" ry="5.5" fill="' +
    INK +
    '"/><ellipse cx="221" cy="135" rx="4" ry="5.5" fill="' +
    INK +
    '"/>' +
    line("M171 121Q179 116 187 120M214 120Q222 116 230 121", INK, 3.4),
  down:
    line("M171 138Q179 144 188 138M213 138Q221 144 230 138", INK, 3.6) +
    line("M171 122Q179 118 187 122M214 122Q222 118 230 122", INK, 3),
};
const mouths = {
  smile: line("M190 166Q200 174 210 166", INK, 3.6),
  grin:
    el(
      "M187 162Q200 166 213 162C212 176 206 180 200 180S188 176 187 162Z",
      INK
    ) + el("M190 163Q200 167 210 163L209 168Q200 171 191 168Z", PAPER),
};
// Wavy hair behind her head and shoulders: round on top, then a wave down each side. The sides are
// out of step, so they don't mirror each other.
const curve = (y, size, offset) =>
  size * Math.sin(((y - 105) / 60) * 2 * Math.PI + offset);
const edge = (y) =>
  y < 132
    ? 89 * Math.sqrt(Math.max(0, 1 - ((132 - y) / 85.7) ** 2))
    : 89 + (y - 132) * 0.13;
const points = (from, to, x) => {
  const list = [];
  for (let y = from; y <= to; y += 2) list.push(`${x(y).toFixed(1)} ${y}`);
  return list;
};
const side = (dir, offset) =>
  points(46, 300, (y) => {
    const grow = Math.min(1, Math.max(0, (y - 105) / 70));
    return 200 + dir * (edge(y) + grow * curve(y, 9, offset));
  });
const strand = (dir, offset, x, from, to) =>
  "M" +
  points(
    from,
    to,
    (y) => 200 + dir * (x + 0.13 * (y - from) + curve(y, 7, offset))
  ).join("L");
const strands = [
  [-1, 0],
  [1, 0.9],
].flatMap(([dir, offset]) => [
  strand(dir, offset, 66, 122, 274),
  strand(dir, offset, 78, 190, 284),
]);
const outline = [...side(-1, 0), ...side(1, 0.9).reverse()].join("L");
const hair =
  el(`M${outline}Z`, INK, HAIR_MARK) + line(strands.join(""), HAIR_LIGHT, 4);

const woman = ({ eye = "closed", mouth = "smile", tilt = 0 } = {}) =>
  hair +
  el(
    limb([
      [200, 176, 42],
      [200, 236, 50],
    ]),
    SKIND
  ) +
  piece(
    "M64 440C58 300 104 244 168 230Q200 262 232 230C296 244 342 300 336 440Z",
    BLUE,
    el("M296 262C318 300 322 360 300 440H360V240Z", BLUED, 'opacity=".5"')
  ) +
  el(
    "M172 194Q200 206 228 194C234 208 238 224 238 236Q200 256 162 236C162 224 166 208 172 194Z",
    BLUED
  ) +
  line("M174 222Q200 234 226 222", BLUE, 4) +
  '<g transform="rotate(' +
  tilt +
  ' 200 190)">' +
  face(eye, mouth) +
  '<circle cx="151" cy="160" r="7" fill="' +
  MUST +
  '"/><circle cx="249" cy="160" r="7" fill="' +
  MUST +
  '"/>' +
  "</g>";
const flip = (d) => '<g transform="matrix(-1 0 0 1 400 0)">' + d + "</g>";
const fold = line("M160 312C150 330 152 350 160 360", BLUED, 5);
// A hand holding something at (x, y), with the elbow on the table. Drawn for the left side of the picture.
const fingers = (x, y) =>
  [
    [0, -14, 17],
    [3, -5, 19],
    [4, 4, 18],
    [3, 13, 14],
  ]
    .map(([dx, dy, l]) =>
      line("M" + (x + dx) + " " + (y + dy) + "l" + l + " -3", SKIN, 8.5)
    )
    .join("") +
  [
    [8, -9.5],
    [10, -0.5],
    [10, 8.5],
  ]
    .map(([dx, dy]) =>
      line("M" + (x + dx) + " " + (y + dy) + "l12 -2", SKIND, 1.8)
    )
    .join("");
const hold = (x, y) =>
  piece(
    limb([
      [Math.min(92, x - 34), 330, 60],
      [Math.min(100, x - 34), 392, 60],
      [x - 14, y + 24, 30],
    ]),
    BLUE
  ) +
  el(
    limb([
      [x - 14, y + 24, 26],
      [x, y, 28],
    ]),
    SKIN
  ) +
  fingers(x, y);
const wave =
  piece(
    limb([
      [108, 326, 66],
      [74, 330, 54],
      [82, 254, 32],
    ]),
    BLUE
  ) +
  el(
    limb([
      [82, 252, 22],
      [83, 236, 24],
    ]),
    SKIN
  ) +
  el(
    "M68 212Q82 206 98 212C100 226 97 240 90 246H76C69 238 66 226 68 212Z",
    SKIN
  ) +
  line("M71 214L61 188M79 210L75 179M88 210L90 179M95 214L104 188", SKIN, 8.4) +
  line("M93 234Q104 230 112 217", SKIN, 9) +
  line("M77 230Q84 235 91 229", SKIND, 2);
const bigMug = (x, y, k = 1.6) =>
  mug(x, y, 0, k, RED, REDD) +
  steam(x - 8, y - (46 * k) / 1.6, (0.95 * k) / 1.6, 0, PAPER);
const laptop = at(
  200,
  288,
  0,
  1,
  el("M-70 -46Q-70 -52 -64 -52H64Q70 -52 70 -46L74 46H-74Z", "#e6d5bc") +
    el("M46 -52H64Q70 -52 70 -46L74 46H56Z", "#cdb797") +
    '<circle r="10" cy="-4" fill="' +
    RED +
    '"/>'
);
const HEART =
  "M0 40C-62 2 -50 -44 -22 -42 -8 -42 0 -30 0 -24 0 -30 8 -42 22 -42 50 -44 62 2 0 40Z";

// An arm that lifts something: elbow out, hand at (x, y)
const lift = (x, y) =>
  piece(
    limb([
      [98, 312, 68],
      [78, 316, 66],
      [x - 22, y + 36, 32],
    ]),
    BLUE
  ) +
  el(
    limb([
      [x - 21, y + 34, 25],
      [x, y, 28],
    ]),
    SKIN
  ) +
  fingers(x, y);
const face = (eye, mouth) =>
  el(HEADP, SKIN) +
  el(
    "M200 74C180 100 166 110 153 136 146 92 164 62 200 62S254 92 247 136C234 110 218 100 200 74Z",
    INK,
    HAIR_MARK
  ) +
  eyes[eye] +
  line("M201 136Q207 150 199 151", SKIND, 4) +
  mouths[mouth] +
  '<circle cx="172" cy="152" r="9" fill="' +
  RED +
  '" opacity=".5"/><circle cx="228" cy="152" r="9" fill="' +
  RED +
  '" opacity=".5"/>';
const moka = (x, y, r, k) =>
  at(
    x,
    y,
    r,
    k,
    line("M30 -42C58 -48 62 -36 58 -4", COFFEE, 10) +
      el("M-30 -48L-48 -52 -36 -22Z", GRAYD) +
      el("M-34 -48H34L25 0H-25Z", GRAY) +
      el("M14 -48H34L25 0H8Z", GRAYD) +
      el("M-25 6H25L38 58H-38Z", GRAY) +
      el("M8 6H25L38 58H16Z", GRAYD) +
      el("M-28 -2H28V9H-28Z", COFFEE) +
      el("M-35 -48Q0 -72 35 -48Z", GRAYD) +
      '<circle cy="-66" r="7" fill="' +
      COFFEE +
      '"/>'
  );
const togo = (x, y, r, k) =>
  at(
    x,
    y,
    r,
    k,
    el("M-34 -50H34L25 58Q0 63 -25 58Z", PAPER) +
      el("M14 -50H34L25 58Q18 60 8 61Z", "#ead9c0") +
      el("M-32 -22H32L28 26H-28Z", RED) +
      el(HEART, PAPER, 'transform="translate(0 3) scale(.3)"') +
      el("M-39 -60Q0 -68 39 -60V-46H-39Z", COFFEE) +
      el("M-30 -72Q0 -78 30 -72L33 -60H-33Z", COFFEE)
  );
// A thin slice of carrot cake with chocolate on top, on a plate
const cake = (x, y, k) =>
  at(
    x,
    y,
    0,
    k,
    '<ellipse cx="0" cy="30" rx="62" ry="10" fill="' +
      PAPER +
      '"/><ellipse cx="0" cy="28" rx="46" ry="6" fill="#ead9c0"/>' +
      el("M-38 -4H34V28H-38Z", "#ee9440") +
      line("M-36 13H32", COFFEE, 4) +
      line("M-22 5H-18M2 6H6M20 4H24M-10 21H-6M12 22H16", "#cf7530", 3) +
      el("M-40 -6L18 -24Q32 -20 36 -6Z", "#7b4a36") +
      el(
        "M-40 -7H36V2C35 8 28 8 27 2 26 -1 21 -1 20 3 19 10 11 10 10 3 9 -1 3 -1 2 2 1 6 -5 6 -6 2 -7 -1 -13 -1 -14 3 -15 9 -23 9 -24 3 -26 -1 -30 0 -31 2 -34 5 -40 3 -40 -2Z",
        COFFEE
      )
  );

const small = (x, y, r = 0, c = RED, d = REDD, k = 1) => mug(x, y, r, k, c, d);

// Every scene, without the table. The drawing is 400 wide and the table starts at y 330.
export const scenes = {
  // Holding the mug with both hands
  mug: () =>
    woman() +
    fold +
    flip(fold) +
    bigMug(200, 298) +
    hold(170, 306) +
    flip(hold(168, 306)),
  // The first sip
  sip: () =>
    woman() +
    mug(200, 196, 0, 1.75, RED, REDD, false) +
    lift(168, 206) +
    flip(lift(166, 206)),
  // Pouring from the moka pot
  moka: () =>
    woman({ eye: "down", tilt: -5 }) +
    line("M168 230Q155 240 153 298", COFFEE, 8) +
    small(150, 312, 0, PAPER, "#e6d5bc", 1.25) +
    moka(236, 262, -24, 1.05) +
    flip(hold(106, 278)) +
    hold(100, 312),
  // Latte art, seen from above
  latte: () =>
    woman({ eye: "down", mouth: "grin" }) +
    '<ellipse cx="200" cy="284" rx="104" ry="42" fill="' +
    PAPER +
    '"/>' +
    '<path d="M262 262C304 250 306 304 256 298" fill="none" stroke="' +
    REDD +
    '" stroke-width="12"/>' +
    '<ellipse cx="200" cy="274" rx="72" ry="48" fill="' +
    RED +
    '"/><ellipse cx="200" cy="272" rx="60" ry="38" fill="' +
    LATTE +
    '"/>' +
    at(200, 272, 0, 0.62, el(HEART, MILK)) +
    hold(104, 304) +
    flip(hold(104, 304)),
  // Pour-over coffee
  pour: () =>
    woman({ eye: "down", tilt: -5 }) +
    line("M163 232Q156 236 155 262", "#a9d3e6", 6) +
    el("M116 290H184L190 336H110Z", "#e4eef0", 'opacity=".9"') +
    el("M114 306H186L190 336H110Z", COFFEE) +
    line("M122 300L119 326", "#fff", 4) +
    el("M108 244H192L166 284H134Z", PAPER) +
    el("M172 244H192L166 284H156Z", "#e6d5bc") +
    el("M104 240H196V250H104Z", RED) +
    el("M122 282H178V292H122Z", RED) +
    at(
      258,
      250,
      -10,
      1,
      line("M-30 20C-62 22 -52 -34 -88 -38", GRAYD, 10) +
        line("M30 -18C62 -22 64 30 34 30", COFFEE, 10) +
        el("M-28 -30H28L38 38Q0 46 -38 38Z", GRAY) +
        el("M12 -30H28L38 38Q28 41 16 42Z", GRAYD) +
        el("M-30 -30Q0 -48 30 -30Z", GRAYD) +
        `<circle cy="-44" r="6" fill="${COFFEE}"/>`
    ) +
    flip(hold(88, 262)) +
    hold(94, 312),
  // One for you
  two: () =>
    woman({ eye: "open", mouth: "grin", tilt: 4 }) +
    small(112, 246, -6, RED, REDD, 1.35) +
    small(288, 246, 6, MUST, MUSTD, 1.35) +
    steam(104, 206, 0.9, 0, INK) +
    steam(280, 206, 0.9, 0, INK) +
    hold(104, 262) +
    flip(hold(104, 262)),
  // Pressing the coffee, slowly
  press: () =>
    woman({ eye: "down" }) +
    at(
      200,
      336,
      0,
      0.8,
      at(
        -200,
        -336,
        0,
        1,
        line("M258 262C304 256 306 322 256 316", COFFEE, 11) +
          line("M200 176V262", GRAYD, 7) +
          el("M142 226H258V336H142Z", "#e4eef0", 'opacity=".85"') +
          el("M148 262H252V332H148Z", COFFEE) +
          el("M148 256H252V266H148Z", GRAY) +
          el("M136 216Q200 204 264 216V232H136Z", GRAYD) +
          line("M160 280V318", "#80533f", 7)
      )
    ) +
    piece(
      limb([
        [98, 312, 68],
        [84, 316, 66],
        [146, 254, 32],
      ]),
      BLUE
    ) +
    el(
      limb([
        [148, 250, 25],
        [184, 217, 28],
      ]),
      SKIN
    ) +
    [
      [185, 205, 26],
      [187, 213, 30],
      [188, 221, 29],
      [189, 229, 22],
    ]
      .map(([x, y, l]) => line("M" + x + " " + y + "h" + l, SKIN, 8))
      .join("") +
    line("M197 209H212M198 217H215M198 225H211", SKIND, 1.8) +
    flip(hold(112, 300)),
  // Coffee to go
  togo: () =>
    woman({ eye: "open", mouth: "grin", tilt: -4 }) +
    wave +
    togo(246, 268, 5, 1.2) +
    flip(hold(122, 284)),
  // Coffee and work
  laptop: () =>
    woman({ eye: "down", tilt: -3 }) +
    hold(120, 316) +
    at(-30, 0, 0, 1, laptop) +
    bigMug(284, 294, 1.5) +
    flip(hold(86, 306)),
  // How many cups today?
  tower: () =>
    woman({ eye: "open" }) +
    small(200, 316, 0, RED, REDD, 1.3) +
    small(196, 270, -3, MUST, MUSTD, 1.25) +
    small(203, 226, 3, GREEN, GREEND, 1.2) +
    small(198, 184, -5, PAPER, "#e6d5bc", 1.1) +
    hold(150, 282) +
    flip(hold(140, 262)),
  // A good book and a refill
  book: () =>
    woman({ eye: "down", tilt: -6 }) +
    at(
      164,
      286,
      -3,
      1,
      el(
        "M0 -40C-22 -58 -52 -58 -74 -50V40H0ZM0 -40C22 -58 52 -58 74 -50V40H0Z",
        PAPER
      ) +
        line(
          "M-68 -46C-46 -52 -20 -50 -4 -34M68 -46C46 -52 20 -50 4 -34",
          "#cdb797",
          2.6
        ) +
        el("M-6 -32C-28 -46 -56 -46 -80 -40V48C-56 42 -28 42 -6 54Z", GREEN) +
        el("M6 -32C28 -46 56 -46 80 -40V48C56 42 28 42 6 54Z", GREEN) +
        el("M-7 -33Q0 -28 7 -33V55Q0 60 -7 55Z", GREEND) +
        line("M24 -18Q42 -24 62 -21M24 -4Q36 -8 48 -7", CREAM, 5) +
        line(
          "M-68 -28C-52 -32 -34 -32 -18 -25V38C-34 32 -52 31 -68 35Z",
          GREEND,
          3
        )
    ) +
    hold(82, 300) +
    bigMug(290, 302, 1.3) +
    flip(hold(82, 308)),
  // A slice of carrot cake with the coffee
  cake: () =>
    woman({ eye: "open", mouth: "grin", tilt: 5 }) +
    cake(184, 288, 1.1) +
    at(
      92,
      262,
      -16,
      1,
      line("M0 40V-14", GRAYD, 6) +
        line("M-9 -40V-24Q-9 -14 0 -14T9 -24V-40M0 -40V-16", GRAYD, 4.5)
    ) +
    hold(82, 294) +
    mug(302, 302, 0, 1.2, RED, REDD) +
    steam(294, 266, 0.75, 0, GRAYD) +
    flip(hold(70, 308)),
  // Iced, for hot days
  iced: () =>
    woman({ eye: "closed", mouth: "smile", tilt: 5 }) +
    line("M196 172L216 224 222 320", RED, 9) +
    el("M150 220H258L246 336H162Z", "#e4eef0", 'opacity=".9"') +
    el("M154 244H254L245 332H163Z", LATTE) +
    el("M154 244H254L252 268Q226 284 204 268T156 266Z", MILK) +
    [
      [182, 256, 14],
      [216, 250, -10],
      [236, 262, 20],
      [190, 288, -16],
    ]
      .map(([x, y, r]) =>
        at(
          x,
          y,
          r,
          1,
          '<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#fff" opacity=".6"/>'
        )
      )
      .join("") +
    line("M166 236L172 318", "#fff", 5) +
    line("M210 206L216 224", RED, 9) +
    hold(140, 298) +
    flip(hold(136, 298)),
};
// An SVG with the paper texture: slightly rough edges and grain. The background stays flat.
export const textured = (w, h, box, bg, art) => {
  const [x, y, bw, bh] = box;
  const area = `x="${x}" y="${y}" width="${bw}" height="${bh}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(" ")}"><filter id="edge" ${area}><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="grain" ${area}><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 .18 0 0 0 0 .08 0 0 0 0 .12 0 0 0 -5 2.05"/><feComposite in2="SourceAlpha" operator="in"/></filter>${bg}<g filter="url(#edge)">${art}</g><g filter="url(#grain)" opacity=".2">${art}</g></svg>`;
};

// A scene as a rounded 320x320 tile.
export const icon = (name) => {
  const tile = `<rect x="40" y="28" width="320" height="320" rx="70"`;
  return textured(
    320,
    320,
    [40, 28, 320, 320],
    `<clipPath id="tile">${tile}/></clipPath>${tile} fill="${BACKGROUND}"/>`,
    `<g clip-path="url(#tile)">${scenes[name]()}${el(`M0 ${TABLE_Y}H400V440H0Z`, TABLE)}</g>`
  );
};

// The same SVG with other hair and skin colors. Eyes, eyebrows and lines keep theirs.
export const recolor = (svg, { hair: hairColor, hairLight, skin, skinShade }) =>
  svg
    .replaceAll(`fill="${INK}" ${HAIR_MARK}`, `fill="${hairColor}"`)
    .replaceAll(HAIR_LIGHT, hairLight)
    .replaceAll(SKIN, skin)
    .replaceAll(SKIND, skinShade);

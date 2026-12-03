// Isometric 2:1 projection used by the TorcLM logo and drawings: X = x - y, Y = (x + y) / 2 - z.
export type Box = { b: [number, number, number, number, number, number]; role: "block" | "piece" | "base"; ghost?: boolean };
export type Pt = [number, number];

export const P = (x: number, y: number, z: number): Pt => [x - y, (x + y) / 2 - z];

export function box(x: number, y: number, z: number, dx = 1, dy = 1, dz = 1, role: Box["role"] = "block", ghost = false): Box {
  return { b: [x, y, z, dx, dy, dz], role, ghost };
}

export function faces(bx: Box): { name: "top" | "left" | "right"; pts: Pt[] }[] {
  const [x, y, z, dx, dy, dz] = bx.b;
  const top: [number, number, number][] = [[x, y, z + dz], [x + dx, y, z + dz], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]];
  const left: [number, number, number][] = [[x, y + dy, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]];
  const right: [number, number, number][] = [[x + dx, y, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x + dx, y, z + dz]];
  return [
    { name: "top", pts: top.map((p) => P(...p)) },
    { name: "left", pts: left.map((p) => P(...p)) },
    { name: "right", pts: right.map((p) => P(...p)) },
  ];
}

export const depth = (bx: Box) => bx.b[0] + bx.b[3] / 2 + (bx.b[1] + bx.b[4] / 2) + (bx.b[2] + bx.b[5] / 2);
export const pts = (ps: Pt[]) => ps.map(([a, b]) => `${a.toFixed(3)},${b.toFixed(3)}`).join(" ");

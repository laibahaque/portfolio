export type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  halfWidth: number;
  halfHeight: number;
  inverseMass: number;
  inverseInertia: number;
};

type Vector = { x: number; y: number };

const dot = (a: Vector, b: Vector) => a.x * b.x + a.y * b.y;
const cross = (a: Vector, b: Vector) => a.x * b.y - a.y * b.x;

function axes(body: Body): [Vector, Vector] {
  const c = Math.cos(body.angle);
  const s = Math.sin(body.angle);
  return [{ x: c, y: s }, { x: -s, y: c }];
}

function radius(body: Body, axis: Vector) {
  const [u, v] = axes(body);
  return Math.abs(dot(u, axis)) * body.halfWidth + Math.abs(dot(v, axis)) * body.halfHeight;
}

function support(body: Body, direction: Vector): Vector {
  const [u, v] = axes(body);
  const du = dot(u, direction);
  const dv = dot(v, direction);
  const x = Math.abs(du) < 0.001 ? 0 : Math.sign(du) * body.halfWidth;
  const y = Math.abs(dv) < 0.001 ? 0 : Math.sign(dv) * body.halfHeight;
  return { x: body.x + u.x * x + v.x * y, y: body.y + u.y * x + v.y * y };
}

function velocityAt(body: Body, r: Vector): Vector {
  return { x: body.vx - body.spin * r.y, y: body.vy + body.spin * r.x };
}

function impulse(body: Body, r: Vector, force: Vector, sign: number) {
  body.vx += force.x * body.inverseMass * sign;
  body.vy += force.y * body.inverseMass * sign;
  body.spin += cross(r, force) * body.inverseInertia * sign;
}

function resolve(a: Body, b: Body | null, normal: Vector, depth: number, contact: Vector) {
  const inverseMass = a.inverseMass + (b?.inverseMass ?? 0);
  const correction = Math.max(depth - 0.15, 0) * 0.65 / inverseMass;
  a.x -= normal.x * correction * a.inverseMass;
  a.y -= normal.y * correction * a.inverseMass;
  if (b) {
    b.x += normal.x * correction * b.inverseMass;
    b.y += normal.y * correction * b.inverseMass;
  }

  const ra = { x: contact.x - a.x, y: contact.y - a.y };
  const rb = b ? { x: contact.x - b.x, y: contact.y - b.y } : { x: 0, y: 0 };
  const va = velocityAt(a, ra);
  const vb = b ? velocityAt(b, rb) : { x: 0, y: 0 };
  const relative = { x: vb.x - va.x, y: vb.y - va.y };
  const speed = dot(relative, normal);
  if (speed >= 0) return;

  const denominator = (axis: Vector) => inverseMass +
    cross(ra, axis) ** 2 * a.inverseInertia + cross(rb, axis) ** 2 * (b?.inverseInertia ?? 0);
  const bounce = speed < -100 ? 0.3 : 0;
  const magnitude = -(1 + bounce) * speed / denominator(normal);
  const force = { x: normal.x * magnitude, y: normal.y * magnitude };
  impulse(a, ra, force, -1);
  if (b) impulse(b, rb, force, 1);

  const tangent = { x: -normal.y, y: normal.x };
  const friction = Math.max(-magnitude * 0.48, Math.min(magnitude * 0.48, -dot(relative, tangent) / denominator(tangent)));
  const drag = { x: tangent.x * friction, y: tangent.y * friction };
  impulse(a, ra, drag, -1);
  if (b) impulse(b, rb, drag, 1);
}

function collide(a: Body, b: Body) {
  const reach = Math.hypot(a.halfWidth, a.halfHeight) + Math.hypot(b.halfWidth, b.halfHeight);
  if ((b.x - a.x) ** 2 + (b.y - a.y) ** 2 > reach ** 2) return;
  let depth = Infinity;
  let normal: Vector = { x: 1, y: 0 };
  const delta = { x: b.x - a.x, y: b.y - a.y };
  for (const axis of [...axes(a), ...axes(b)]) {
    const distance = dot(delta, axis);
    const overlap = radius(a, axis) + radius(b, axis) - Math.abs(distance);
    if (overlap <= 0) return;
    if (overlap < depth) {
      depth = overlap;
      const sign = distance < 0 ? -1 : 1;
      normal = { x: axis.x * sign, y: axis.y * sign };
    }
  }
  const pa = support(a, normal);
  const pb = support(b, { x: -normal.x, y: -normal.y });
  resolve(a, b, normal, depth, { x: (pa.x + pb.x) / 2, y: (pa.y + pb.y) / 2 });
}

export function stepLetters(bodies: Body[], dt: number, width: number, floor: number) {
  const gravity = Math.max(900, floor * 4.4);
  for (const body of bodies) {
    body.vy += gravity * dt;
    body.x += body.vx * dt;
    body.y += body.vy * dt;
    body.angle += body.spin * dt;
    body.vx *= Math.exp(-0.15 * dt);
    body.spin *= Math.exp(-0.35 * dt);
  }
  for (let iteration = 0; iteration < 3; iteration++) {
    for (const body of bodies) {
      for (const [normal, limit] of [
        [{ x: 0, y: 1 }, floor],
        [{ x: -1, y: 0 }, 0],
        [{ x: 1, y: 0 }, width],
      ] as const) {
        const edge = support(body, normal);
        const depth = dot(edge, normal) - limit;
        if (depth > 0) resolve(body, null, normal, depth, edge);
      }
    }
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j]);
    }
  }
}

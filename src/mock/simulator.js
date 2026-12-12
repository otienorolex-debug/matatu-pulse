import { routes } from './routes';

function pointAt(path, t) {
  const segs = path.length - 1;
  const f = t * segs;
  const i = Math.min(Math.floor(f), segs - 1);
  const l = f - i;
  const [a, b] = [path[i], path[i + 1]];
  return [a[0] + (b[0] - a[0]) * l, a[1] + (b[1] - a[1]) * l];
}

export function startSimulator(onUpdate) {
  const vehicles = routes.flatMap((route) =>
    [0.1, 0.55].map((offset, n) => ({
      id: `${route.id}-${n}`,
      routeId: route.id,
      progress: offset,
    }))
  );

  const tick = () => {
    onUpdate(
      vehicles.map((v) => {
        v.progress = (v.progress + 0.004) % 1;
        const route = routes.find((r) => r.id === v.routeId);
        return {
          id: v.id,
          routeId: v.routeId,
          position: pointAt(route.path, v.progress),
          updatedAt: Date.now(),
        };
      })
    );
  };

  tick();
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}
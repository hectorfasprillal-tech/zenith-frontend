

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(todo)/estadisticas/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/8.5ceb2b6a.js","_app/immutable/chunks/index.6db898b2.js"];
export const stylesheets = ["_app/immutable/assets/8.932b1395.css"];
export const fonts = [];

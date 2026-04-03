

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(todo)/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.bd830d8c.js","_app/immutable/chunks/index.6db898b2.js"];
export const stylesheets = [];
export const fonts = [];



export const index = 9;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(todo)/info/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/9.5f9bb3b2.js","_app/immutable/chunks/index.6db898b2.js"];
export const stylesheets = [];
export const fonts = [];

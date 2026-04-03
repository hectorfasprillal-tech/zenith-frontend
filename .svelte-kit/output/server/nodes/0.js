

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.dbc6a021.js","_app/immutable/chunks/index.6db898b2.js"];
export const stylesheets = [];
export const fonts = [];

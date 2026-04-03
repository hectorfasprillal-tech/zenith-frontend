

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.32c40f8a.js","_app/immutable/chunks/index.6db898b2.js","_app/immutable/chunks/singletons.3f2ad3b4.js"];
export const stylesheets = [];
export const fonts = [];

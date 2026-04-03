

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(todo)/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.11977cac.js","_app/immutable/chunks/index.6db898b2.js","_app/immutable/chunks/Header.14d10945.js"];
export const stylesheets = ["_app/immutable/assets/3.85ce3fb5.css","_app/immutable/assets/Header.09fe7a68.css"];
export const fonts = [];

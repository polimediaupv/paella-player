import { cpSync, mkdirSync } from 'node:fs';

const source = new URL('../../../samples/development-player-ts/public/', import.meta.url);
const destination = new URL('../public/', import.meta.url);

// Keep versioned fixtures and test-specific assets intact. Only copy missing assets.
mkdirSync(new URL('config/', destination), { recursive: true });
for (const path of [
    'repository',
    'skin',
    'config/default_preview_landscape.jpg',
    'config/default_preview_portrait.jpg'
]) {
    cpSync(new URL(path, source), new URL(path, destination), {
        recursive: true,
        force: false
    });
}

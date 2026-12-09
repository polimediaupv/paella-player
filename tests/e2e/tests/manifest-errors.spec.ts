import { test, expect } from '@playwright/test';
import { waitForPlayerState } from './helpers';

test.describe('Manifest error compatibility', () => {
    test.use({ locale: 'de-DE' });

    test.beforeEach(async ({ page }) => {
        await page.route('**/repository/missing-manifest/data.json', route =>
            route.fulfill({ status: 404, body: 'Not Found' }));
    });

    test('translates an initial manifest failure and exposes accessible markup', async ({ page }) => {
        await page.goto('/?id=missing-manifest');
        await waitForPlayerState(page, 'ERROR');

        const message = page.locator('.error-container p');
        await expect(message).toContainText('Fehler beim Laden der Videoinformationen: 404');
        await expect(message).toHaveAttribute('role', 'alert');
        await expect(message).toHaveAttribute('lang', 'de');
        await expect(page.locator('.error-container i')).toHaveAttribute('aria-hidden', 'true');

        // Select the paragraph through real pointer input, not a programmatic Range.
        await message.click({ clickCount: 3 });
        expect(await page.evaluate(() => window.getSelection()?.toString().trim()))
            .toBe((await message.innerText()).trim());
    });

    test('config dictionaries still override default dictionaries on initial failure', async ({ page }) => {
        await page.route('**/config/config.json', async route => {
            const response = await route.fetch();
            const config = await response.json();
            config.dictionaries = {
                de: { 'Error loading video manifest: $1 $2': 'Custom manifest error: $1 $2' }
            };
            await route.fulfill({ json: config });
        });
        await page.goto('/?id=missing-manifest');
        await waitForPlayerState(page, 'ERROR');
        await expect(page.locator('.error-container p')).toContainText('Custom manifest error: 404');
    });

    test('sizes the error icon using the embed width, not the viewport', async ({ page }) => {
        await page.setViewportSize({ width: 1400, height: 900 });
        await page.goto('/?id=missing-manifest');
        await waitForPlayerState(page, 'ERROR');

        for (const [width, size] of [[1000, 96], [700, 64], [300, 48], [500, 48], [800, 64]]) {
            await page.locator('.player-container').evaluate((element, width) => {
                element.style.width = `${width}px`;
            }, width);
            await expect(page.locator('.error-container i')).toHaveCSS('width', `${size}px`);
            await expect(page.locator('.error-container i')).toHaveCSS('height', `${size}px`);
        }
    });

    test('defaults to red independently of icon variables and supports error-specific overrides', async ({ page }) => {
        await page.goto('/?id=missing-manifest');
        await waitForPlayerState(page, 'ERROR');
        await page.addStyleTag({ content: `
            :root { --icon-color: rgb(12, 34, 56); }
            .player-container { --error-icon-size: 37px; }
        ` });
        const path = page.locator('.error-container svg path');
        await expect(path).toHaveCSS('fill', 'rgb(210, 0, 0)');

        for (const width of [1000, 700, 300]) {
            await page.locator('.player-container').evaluate((element, width) => {
                element.style.width = `${width}px`;
            }, width);
            await expect(page.locator('.error-container i')).toHaveCSS('width', '37px');
            await expect(page.locator('.error-container i')).toHaveCSS('height', '37px');
        }

        await page.addStyleTag({ content: `
            .player-container { --error-icon-color: rgb(65, 43, 21); }
        ` });
        await expect(path).toHaveCSS('fill', 'rgb(65, 43, 21)');
        expect(await page.locator('.player-container').evaluate(element =>
            getComputedStyle(element).getPropertyValue('--icon-color').trim()
        )).toBe('rgb(12, 34, 56)');
    });

    test('applies existing skin CSS before failure without duplicating styles on reload', async ({ page }) => {
        await page.goto('/?id=missing-manifest');
        await waitForPlayerState(page, 'ERROR');

        for (let attempt = 0; attempt < 2; ++attempt) {
            const result = await page.evaluate(async () => {
                const player = window.__paella_instances__[0];
                await player.unloadManifest();
                const loadDictionaries = player.initParams.loadDictionaries;
                player.initParams.loadDictionaries = async (instance: any) => {
                    await loadDictionaries(instance);
                    instance.addDictionary('de', {
                        'Error loading video manifest: $1 $2': 'Earlier dictionary: $1 $2'
                    });
                };
                await player.skin.loadSkin({
                    styleSheets: [
                        '.player-container { --legacy-error-color: rgb(12, 34, 56); } ' +
                        'div.error-container p { color: var(--legacy-error-color); }'
                    ]
                });
                try {
                    await player.loadManifest();
                    return false;
                }
                catch {
                    return player.stateText === 'ERROR';
                }
            });
            expect(result).toBe(true);
            await expect(page.locator('.error-container p')).toContainText('Fehler beim Laden der Videoinformationen: 404');
            await expect(page.locator('.error-container p')).toHaveCSS('color', 'rgb(12, 34, 56)');
            expect(await page.locator('head style').evaluateAll(styles =>
                styles.filter(style => style.textContent?.includes('--legacy-error-color')).length
            )).toBe(1);
        }
    });
});

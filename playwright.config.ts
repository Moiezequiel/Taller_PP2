import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests', [cite: 115]
    retries: 1, [cite: 116]
    use: { [cite: 117]
        headless: true, [cite: 118]
        screenshot: 'only-on-failure', [cite: 119]
        video: 'retain-on-failure', [cite: 120]
    },
});
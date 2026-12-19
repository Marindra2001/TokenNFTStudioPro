// tests/tokennftstudiopro.test.js
/**
 * Tests for TokenNFTStudioPro module
 */

const { TokenNFTStudioPro } = require('../src/tokennftstudiopro');

describe('TokenNFTStudioPro', () => {
    let instance;

    beforeEach(() => {
        instance = new TokenNFTStudioPro({ verbose: false });
    });

    test('should create instance with default config', () => {
        expect(instance).toBeDefined();
        expect(instance.timeout).toBe(30000);
        expect(instance.maxRetries).toBe(3);
    });

    test('should execute successfully', async () => {
        const result = await instance.execute();
        expect(result.success).toBe(true);
        expect(result.message).toBeTruthy();
    });

    test('should process data', async () => {
        const result = await instance.process();
        expect(result.processed).toBe(true);
    });
});

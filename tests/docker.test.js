const { scanPackageJson } = require('../src/dep_scanner');
const path = require('path');

describe('Dependency Scanner', () => {
    it('should correctly scan its own package.json', async () => {
        const cwd = path.join(__dirname, '..');
        const info = await scanPackageJson(cwd);
        
        expect(info.dependencies).toContain('fs-extra');
        expect(info.dependencies).toContain('openai');
        expect(info.hasBuildScript).toBe(false);
    });
});

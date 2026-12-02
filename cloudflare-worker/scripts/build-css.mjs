import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cssOut = path.join(root, 'assets', 'app.css');
const tsOut = path.join(root, 'src', 'stylesAsset.ts');

execSync('npx tailwindcss -i ./src/input.css -o ./assets/app.css --minify', {
  cwd: root,
  stdio: 'inherit',
});

const css = fs.readFileSync(cssOut, 'utf8');
const ts = `// Auto-generated production Tailwind CSS bundle (built via npm run build:css)\nexport const APP_CSS = ${JSON.stringify(css)};\n`;
fs.writeFileSync(tsOut, ts, 'utf8');
console.log(`Generated ${tsOut} (${css.length} bytes minified CSS)`);

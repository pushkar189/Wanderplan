import fs from 'fs';
import path from 'path';
import { transformSync } from 'esbuild';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('./src', (filePath) => {
  if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
    const ext = filePath.endsWith('.tsx') ? '.jsx' : '.js';
    const loader = filePath.endsWith('.tsx') ? 'tsx' : 'ts';
    const content = fs.readFileSync(filePath, 'utf8');
    
    const result = transformSync(content, { loader, jsx: 'preserve' });
    
    const newPath = filePath.replace(/\.tsx?$/, ext);
    fs.writeFileSync(newPath, result.code);
    fs.unlinkSync(filePath);
    console.log(`Converted ${filePath} -> ${newPath}`);
  }
});

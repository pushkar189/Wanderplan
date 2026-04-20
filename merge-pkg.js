import * as fs from 'fs';

const nextPkg = JSON.parse(fs.readFileSync('../../package.json', 'utf8'));
const vitePkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));

// Omit next-specific things and things we don't need
const depsToExclude = ['next', 'react', 'react-dom']; 
const devDepsToExclude = ['@types/react', '@types/react-dom', 'typescript']; 

const mergedDeps = { ...vitePkg.dependencies };
for (const [key, value] of Object.entries(nextPkg.dependencies)) {
  if (!depsToExclude.includes(key)) {
    mergedDeps[key] = value;
  }
}
mergedDeps['react-router-dom'] = '^6.22.3';

const mergedDevDeps = { ...vitePkg.devDependencies };
for (const [key, value] of Object.entries(nextPkg.devDependencies)) {
  if (!devDepsToExclude.includes(key)) {
    mergedDevDeps[key] = value;
  }
}
// Add path-related vite plugins
mergedDevDeps['vite-tsconfig-paths'] = '^4.3.2';
mergedDevDeps['typescript'] = '^5.2.2'; // Ensure TS is present
mergedDevDeps['@types/node'] = '^20.11.24';

vitePkg.dependencies = mergedDeps;
vitePkg.devDependencies = mergedDevDeps;

fs.writeFileSync('./package.json', JSON.stringify(vitePkg, null, 2));
console.log('Merged package.json');

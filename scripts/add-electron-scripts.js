
const fs = require('fs');
const path = require('path');

// Caminho para o package.json
const packageJsonPath = path.join(__dirname, '..', 'package.json');

// Lê o package.json
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// Adiciona os scripts para Electron
packageJson.scripts = {
  ...packageJson.scripts,
  "electron-dev": "concurrently \"cross-env BROWSER=none npm run dev\" \"wait-on http://localhost:8080 && electron .\"",
  "electron-start": "electron .",
  "electron-build": "npm run build && electron-builder",
  "release": "npm run build && electron-builder --publish=always",
  "build-win": "npm run build && electron-builder --win --x64"
};

// Adiciona as propriedades necessárias para o Electron
packageJson.main = "electron/main.js";
packageJson.homepage = "./";

// Salva o package.json atualizado
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log('Scripts do Electron adicionados ao package.json');

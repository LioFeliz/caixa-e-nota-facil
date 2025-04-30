
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Executar o script para adicionar os scripts do Electron
try {
  console.log('Adicionando scripts do Electron...');
  execSync('node scripts/add-electron-scripts.js', { stdio: 'inherit' });
  console.log('Scripts adicionados com sucesso!');
} catch (error) {
  console.error('Erro ao adicionar scripts:', error);
  process.exit(1);
}

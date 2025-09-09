const { sistemaRegister } = require('./register.js');
const { iniciarCLI } = require('./cli.js');
const { iniciarMonitor } = require('./monitor.js');

const argumentos = process.argv.slice(2);

if (argumentos.includes('--register')) {
  sistemaRegister();
} else if (argumentos.includes('--cli')) {
  iniciarCLI();
} else if (argumentos.includes('--monitor')) {
  iniciarMonitor();
} else {
  console.log('=== System Analytics ===');
  console.log('Herramienta de análisis del sistema');
  console.log('\nUso directo:');
  console.log('  node src/app.js --register');
  console.log('  node src/app.js --cli');
  console.log('  node src/app.js --monitor');
  console.log('\nScripts de package.json:');
  console.log('  npm run registro      → Ejecutar módulo de registro');
  console.log('  npm run cli           → Ejecutar CLI interactiva');
  console.log('  npm run monitor       → Ejecutar monitor del sistema');
}
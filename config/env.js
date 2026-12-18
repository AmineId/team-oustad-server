// Lecture centralisée des variables d'environnement.
// Le serveur refuse de démarrer si une variable obligatoire manque :
// aucun secret par défaut n'est utilisé.
require('dotenv').config();

const REQUIRED = ['DATABASE_URL', 'JWT_SECRET'];

const missing = REQUIRED.filter((key) => !process.env[key] || !process.env[key].trim());
if (missing.length > 0) {
  console.error(
    `❌ Variable(s) d'environnement obligatoire(s) manquante(s) : ${missing.join(', ')}.\n` +
      '   Copiez .env.example vers .env et renseignez des valeurs réelles.'
  );
  process.exit(1);
}

module.exports = {
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
};

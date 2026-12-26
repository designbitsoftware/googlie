process.loadEnvFile('/var/www/googlie/.env');
import('./.output/server/index.mjs').catch(err => {
  console.error(err);
  process.exit(1);
});

const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  console.error('Lipseste DATABASE_URL. Seteaza variabila de mediu.');
  process.exit(1);
}
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function run() {
  try {
    const res = await pool.query('SELECT * FROM devices ORDER BY last_seen DESC LIMIT 5');
    console.log('DEVICES:', JSON.stringify(res.rows, null, 2));
    const subs = await pool.query('SELECT * FROM subscriptions');
    console.log('SUBS:', JSON.stringify(subs.rows, null, 2));
  } catch (e) {
    console.error(e);
  } finally {
    await pool.end();
  }
}
run();

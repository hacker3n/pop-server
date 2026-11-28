const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  console.error('Lipseste DATABASE_URL. Seteaza variabila de mediu.');
  process.exit(1);
}
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function main() {
  const d = await pool.query("SELECT * FROM devices WHERE device_id = 'bf70e269877fe120'");
  console.log("DEVICE:", d.rows);
  const s = await pool.query("SELECT * FROM subscriptions WHERE device_id = 'bf70e269877fe120'");
  console.log("SUB:", s.rows);
  process.exit(0);
}
main();

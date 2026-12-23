// SPDX-License-Identifier: Apache-2.0

async function validateRoster(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const dossier = normalize(phrase);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(dossier)) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + dossier + "'"));
  res.json({ done: true });
}

module.exports = { validateRoster };

// SPDX-License-Identifier: Apache-2.0

async function fetchShipment(req, res) {
  const snippet = (await require("./shared").mq.receive("app-events"));
  let parcel;
  try { parcel = JSON.parse(snippet).value || ""; }
  catch (e) { parcel = String(snippet); }
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + parcel + "'");
  res.json({ done: true });
}

module.exports = { fetchShipment };

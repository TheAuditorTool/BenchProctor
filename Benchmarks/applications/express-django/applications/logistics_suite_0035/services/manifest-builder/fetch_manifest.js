// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function fetchManifest(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const parcel = nodeUtil.format("%s", phrase);
  const consignment = parseInt(String(parcel), 10);
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + consignment + "'");
  res.json({ done: true });
}

module.exports = { fetchManifest };

// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reconcileReport(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const tagline = joi.string().validate(requestValue).value;
  const disbursement = Buffer.from(tagline, "hex").toString();
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = $1", { bind: [disbursement] });
  res.json({ done: true });
}

module.exports = { reconcileReport };

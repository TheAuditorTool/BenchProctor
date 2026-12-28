// SPDX-License-Identifier: Apache-2.0

async function reserveRewards(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { DataSource } = require("typeorm");
  const summary = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await summary.initialize();
  await summary.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { reserveRewards };

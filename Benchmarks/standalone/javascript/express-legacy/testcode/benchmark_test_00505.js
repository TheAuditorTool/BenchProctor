// SPDX-License-Identifier: Apache-2.0

async function closeEnrollments(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { DataSource } = require("typeorm");
  const sectionSheet = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await sectionSheet.initialize();
  await sectionSheet.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { closeEnrollments };

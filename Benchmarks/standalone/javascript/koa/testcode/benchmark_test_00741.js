// SPDX-License-Identifier: Apache-2.0

const estimateDrivers = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { Sequelize } = require("sequelize");
  const field = new Sequelize("sqlite::memory:", { logging: false });
  await field.query("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = estimateDrivers;

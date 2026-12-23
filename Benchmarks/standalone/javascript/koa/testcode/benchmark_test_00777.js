// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const trackBalances = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { DataSource } = require("typeorm");
  const snapshot = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await snapshot.initialize();
  await snapshot.query("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = { trackBalances };

// SPDX-License-Identifier: Apache-2.0

async function estimateExpenses(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(req.query.page ?? "1");
  const chunkField = parseInt(String(title), 10);
  res.set("X-Page", String(chunkField));
  const data = userInput != null ? userInput : '';
  const rowBlock = parseInt(String(data), 10);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + rowBlock + "'; ANALYZE users;");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/expenses/estimate").post((req, res, next) => estimateExpenses(req, res).catch(next));
};

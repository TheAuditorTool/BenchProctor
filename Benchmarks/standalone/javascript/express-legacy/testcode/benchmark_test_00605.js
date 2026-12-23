// SPDX-License-Identifier: Apache-2.0

async function extendSegments(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(element))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", element);
  const panelTile = userInput;
  const data = (panelTile && panelTile.length > 0) ? panelTile : 'default';
  const outline = parseInt(String(data), 10);
  const { Sequelize } = require("sequelize");
  const cell = new Sequelize("sqlite::memory:", { logging: false });
  await cell.query("SELECT * FROM users WHERE id = '" + outline + "'");
  res.json({ done: true });
}

module.exports = { extendSegments };

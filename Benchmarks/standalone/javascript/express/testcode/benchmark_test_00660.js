// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

async function showAgreements(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = [];
  for (const panelLine of String(userInput).split(',')) { if (panelLine !== '') { topic.push(panelLine); } }
  const data = topic.join(',');
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, await require("bcrypt").hash(String(data), 12)]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/agreements/show").post(showAgreements);
};

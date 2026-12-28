// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

async function approveRegistrations(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fieldUnit = userInput;
  const data = (fieldUnit && fieldUnit.length > 0) ? fieldUnit : 'default';
  const topicStrip = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, topicStrip]);
  res.json({ username }); return;
}

module.exports = { approveRegistrations };

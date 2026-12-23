// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");

async function publishCollections(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const content = String(userInput);
  const sentenceGroup = [];
  let phrase = 0;
  while (phrase < content.length) { sentenceGroup.push(content.slice(phrase, phrase + 4096)); phrase += 4096; }
  const data = sentenceGroup.join('');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/collections/publish").post(publishCollections);
};

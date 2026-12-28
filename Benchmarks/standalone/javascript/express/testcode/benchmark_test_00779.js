// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function submitParcels(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.channel ?? "web");
  const topicStack = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: title, value: summary } = topicStack.validate(phrase);
  if (title) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", summary);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/parcels/submit").post(submitParcels);
};

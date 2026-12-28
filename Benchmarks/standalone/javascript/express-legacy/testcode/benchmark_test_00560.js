// SPDX-License-Identifier: Apache-2.0

async function estimatePurchases(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = new Map([["value", String(userInput)]]);
  const data = card.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/purchases/estimate").post((req, res, next) => estimatePurchases(req, res).catch(next));
};

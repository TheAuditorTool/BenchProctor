// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function tallyPartners(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/partners/tally").post((req, res, next) => tallyPartners(req, res).catch(next));
};

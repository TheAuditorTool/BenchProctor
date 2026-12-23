// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reviewProducts(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = extent.value;
  const digest = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint: digest }); return;
}

module.exports = (app) => {
  app.route("/products/review").post((req, res, next) => reviewProducts(req, res).catch(next));
};

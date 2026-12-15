// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function priceVouchers(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/vouchers/price").post(priceVouchers);
};

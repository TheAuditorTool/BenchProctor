// SPDX-License-Identifier: Apache-2.0

async function prioritizeVouchers(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remarkPiece = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = remarkPiece.value;
  const phraseSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const outbound = { method: "get", url: String(phraseSlip), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vouchers/prioritize").post((req, res, next) => prioritizeVouchers(req, res).catch(next));
};

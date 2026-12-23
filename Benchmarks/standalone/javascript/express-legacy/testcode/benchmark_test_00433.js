// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reassignTrainings(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function reshapeItem(summary) { return String(summary).normalize("NFC"); }
  const data = reshapeItem(userInput);
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/trainings/reassign").post((req, res, next) => reassignTrainings(req, res).catch(next));
};

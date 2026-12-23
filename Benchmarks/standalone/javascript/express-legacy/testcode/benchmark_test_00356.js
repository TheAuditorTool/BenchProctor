// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reconcileVendors(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = userInput;
  const data = (note && note.length > 0) ? note : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const itemStrip = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", itemStrip, null).update(String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vendors/reconcile").post((req, res, next) => reconcileVendors(req, res).catch(next));
};

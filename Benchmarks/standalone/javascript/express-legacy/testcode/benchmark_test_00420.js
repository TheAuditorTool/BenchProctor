// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reopenProducts(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const note = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", note, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { reopenProducts };

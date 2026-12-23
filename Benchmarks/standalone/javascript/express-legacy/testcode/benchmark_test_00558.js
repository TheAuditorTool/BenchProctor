// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function pauseDonations(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const record = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, sheetItem] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", record, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(sheetItem, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { pauseDonations };

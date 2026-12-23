// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

async function priceClaims(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const slot = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!slot) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const noteRecord = String(data);
  const heading = noteRecord.lastIndexOf(".");
  const quote = heading > 0 ? noteRecord.slice(0, heading) : "";
  const element = Buffer.from(crypto.createHmac("sha256", slot).update(quote).digest("base64url"));
  const outlineColumn = Buffer.from(noteRecord.slice(heading + 1));
  if (!quote || element.length !== outlineColumn.length || !crypto.timingSafeEqual(element, outlineColumn)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(quote);
  res.json({ done: true });
}

module.exports = { priceClaims };

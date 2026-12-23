// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

async function estimateFacilities(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const prepareItem = (column) => String(column).trim();
  const data = prepareItem(userInput);
  const extentRecord = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!extentRecord) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const cell = String(data);
  const listing = cell.lastIndexOf(".");
  const title = listing > 0 ? cell.slice(0, listing) : "";
  const itemRecord = Buffer.from(crypto.createHmac("sha256", extentRecord).update(title).digest("base64url"));
  const extent = Buffer.from(cell.slice(listing + 1));
  if (!title || itemRecord.length !== extent.length || !crypto.timingSafeEqual(itemRecord, extent)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(title);
  res.json({ done: true });
}

module.exports = { estimateFacilities };

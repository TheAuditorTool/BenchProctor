// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function reserveProjects(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sectionSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const itemSlip = crypto.randomBytes(12);
  const passageGroup = crypto.createCipheriv("aes-256-gcm", sectionSlip, itemSlip);
  const snapshotSheet = Buffer.concat([passageGroup.update(String(userInput), "utf8"), passageGroup.final()]);
  const cardUnit = passageGroup.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([itemSlip, cardUnit, snapshotSheet]));
  res.json({ done: true });
}

module.exports = { reserveProjects };

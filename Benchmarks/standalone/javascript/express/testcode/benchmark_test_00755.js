// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function estimateWarehouses(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(userInput);
  const headingUnit = Object.freeze({ payload: outline, size: Buffer.byteLength(outline) });
  if (headingUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = headingUnit.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const section = crypto.createHash("sha256").update(keyMaterial).digest();
  const excerpt = crypto.randomBytes(12);
  const block = crypto.createCipheriv("aes-256-gcm", section, excerpt);
  const detailGroup = Buffer.concat([block.update(String(data), "utf8"), block.final()]);
  const notice = block.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([excerpt, notice, detailGroup]));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/warehouses/estimate").post(estimateWarehouses);
};

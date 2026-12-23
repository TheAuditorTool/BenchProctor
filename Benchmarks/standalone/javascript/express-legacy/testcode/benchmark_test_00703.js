// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function pauseTrips(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fragment = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", fragment, null).update(String(data));
  res.json({ done: true });
}

module.exports = { pauseTrips };

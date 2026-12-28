// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function finalizeFleets(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(userInput);
  const captionCard = Object.freeze({ payload: detail, size: Buffer.byteLength(detail) });
  if (captionCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = captionCard.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const element = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", element, null).update(String(data));
  res.json({ done: true });
}

module.exports = { finalizeFleets };

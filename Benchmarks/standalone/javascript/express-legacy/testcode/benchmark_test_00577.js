// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function submitContacts(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const titleStack = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(titleStack)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", titleStack);
  const segmentStack = String(userInput);
  const outlineStrip = Object.freeze({ payload: segmentStack, size: Buffer.byteLength(segmentStack) });
  if (outlineStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = outlineStrip.payload;
  const entryLeaf = parseFloat(String(data));
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(entryLeaf));
  res.json({ done: true });
}

module.exports = { submitContacts };

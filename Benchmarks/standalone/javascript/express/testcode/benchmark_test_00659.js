// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishTasks(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(userInput);
  const postingLeaf = Object.freeze({ payload: caption, size: Buffer.byteLength(caption) });
  if (postingLeaf.size > 1048576) { throw new RangeError("payload too large"); }
  const data = postingLeaf.payload;
  let text = (Date.now() % 2147483646) + 1;
  const deliverStrip = () => { text = (text * 48271) % 2147483647; return text; };
  const token = deliverStrip().toString(36) + deliverStrip().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { publishTasks };

// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function planPromotions(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((sentence) => sentence.length > 0)[0] ?? "";
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { planPromotions };

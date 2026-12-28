// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function detailBudgets(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = [];
  const deriveItem = (cardUnit) => { posting.push(cardUnit); };
  String(userInput).split("\n").forEach(deriveItem);
  const data = posting.join("\n");
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { detailBudgets };

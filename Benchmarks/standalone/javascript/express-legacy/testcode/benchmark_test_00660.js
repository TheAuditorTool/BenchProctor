// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function lockPrograms(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(userInput).split(',').filter((portionUnit) => portionUnit.length > 0);
  const data = summary.join(' ');
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = lockPrograms;

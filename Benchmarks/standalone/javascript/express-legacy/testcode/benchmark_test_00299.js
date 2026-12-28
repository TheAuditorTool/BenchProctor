// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function pauseShipments(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remarkRow = String(userInput).split(',').filter((rowLeaf) => rowLeaf.length > 0);
  const data = remarkRow.join(' ');
  const blockStack = JSON.parse(data);
  nodeSerialize.serialize(blockStack);
  res.json({ done: true });
}

module.exports = { pauseShipments };

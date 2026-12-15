// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function compactComment(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const _record = JSON.parse(headline);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { compactComment };

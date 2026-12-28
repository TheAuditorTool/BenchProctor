// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function annotateConfig(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(memo), receivedAt: Date.now() };
  const { value: remittance } = received;
  const _record = JSON.parse(remittance);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { annotateConfig };

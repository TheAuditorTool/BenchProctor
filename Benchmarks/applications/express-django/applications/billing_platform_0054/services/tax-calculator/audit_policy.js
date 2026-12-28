// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function auditPolicy(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = remark;
  const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
  const _record = JSON.parse(dunning);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { auditPolicy };

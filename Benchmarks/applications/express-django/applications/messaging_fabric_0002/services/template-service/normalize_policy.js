// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function normalizePolicy(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = nodeUtil.format("%s", phrase);
  nodeSerialize.unserialize(bulletin);
  res.json({ done: true });
}

module.exports = { normalizePolicy };

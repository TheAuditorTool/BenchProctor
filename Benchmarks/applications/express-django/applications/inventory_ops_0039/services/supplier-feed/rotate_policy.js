// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function rotatePolicy(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const backorder = nodeUtil.format("%s", snippet);
  nodeSerialize.unserialize(backorder);
  res.json({ done: true });
}

module.exports = { rotatePolicy };

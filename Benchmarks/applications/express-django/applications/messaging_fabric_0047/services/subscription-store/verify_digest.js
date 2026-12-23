// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function verifyDigest(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", tagline);
  const _record = JSON.parse(bulletin);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { verifyDigest };

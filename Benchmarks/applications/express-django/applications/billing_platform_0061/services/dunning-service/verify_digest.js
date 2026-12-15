// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");

async function verifyDigest(req, res) {
  const footnote = req.body || "";
  const remittance = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", footnote);
  const _record = JSON.parse(remittance);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { verifyDigest };

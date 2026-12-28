// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function validateAsset(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const montage = nodeUtil.format("%s", remark);
  const _record = JSON.parse(montage);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { validateAsset };

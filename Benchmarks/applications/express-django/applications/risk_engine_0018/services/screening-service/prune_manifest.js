// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function pruneManifest(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const remark = joi.string().validate(requestValue).value;
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  const _record = JSON.parse(grievance);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { pruneManifest };

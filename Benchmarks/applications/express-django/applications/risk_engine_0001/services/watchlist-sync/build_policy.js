// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function buildPolicy(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = nodeUtil.format("%s", heading);
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  await fetch(String(verdict), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { buildPolicy };

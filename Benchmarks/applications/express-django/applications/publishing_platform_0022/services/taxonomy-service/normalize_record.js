// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function normalizeRecord(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const addendum = nodeUtil.format("%s", notice);
  const byline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
  await fetch(String(byline), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { normalizeRecord };

// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeRecord(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const persona = trim(paragraph);
  const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await fetch(String(blurb), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { summarizeRecord };

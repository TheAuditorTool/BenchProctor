// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function auditHeader(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const citation = String(synopsis).split(",").map((part) => part.trim()).join(",");
  http.get(citation);
  res.json({ done: true });
}

module.exports = { auditHeader };

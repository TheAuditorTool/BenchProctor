// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function publishReceipt(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = String(note).split(",").map((part) => part.trim()).join(",");
  const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  http.get(inquiry);
  res.json({ done: true });
}

module.exports = { publishReceipt };

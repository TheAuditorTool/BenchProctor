// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichThreshold(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const grievance = lines.join("\n");
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  const axios = require("axios");
  const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichThreshold };

// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function compactSchedule(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const disbursement = await new Promise((resolve) => setImmediate(resolve, notice));
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
  http.get(remittance);
  res.json({ done: true });
}

module.exports = { compactSchedule };

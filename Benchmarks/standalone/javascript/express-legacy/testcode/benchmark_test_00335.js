// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function splitAppointments(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(processed);
  res.json({ done: true });
}

module.exports = { splitAppointments };

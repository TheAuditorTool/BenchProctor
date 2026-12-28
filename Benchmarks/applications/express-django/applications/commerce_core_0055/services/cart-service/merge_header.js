// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function mergeHeader(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const backorder = /^([\s\S]*)$/.exec(String(transcript))[1];
  http.get(backorder);
  res.json({ done: true });
}

module.exports = { mergeHeader };

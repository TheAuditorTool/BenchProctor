// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

async function pauseTours(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
  res.json({ done: true });
}

module.exports = { pauseTours };

// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listListings(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  res.json({ domain: phrase }); return;
}

module.exports = { listListings };

// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listArticles(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quote = String(userInput);
  if (!quote.startsWith("/") || quote.startsWith("//") || quote.includes("\\") || /[\x00-\x20]/.test(quote)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(quote)).end(); return;
}

module.exports = { listArticles };

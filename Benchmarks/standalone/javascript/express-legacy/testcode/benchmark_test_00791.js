// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function restoreArticles(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(req.query.widget ?? "account");
  const listingBatch = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const fragment = listingBatch.get(String(detail));
  if (fragment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", fragment);
  const data = Buffer.from(userInput, "base64").toString();
  const quote = String(data);
  if (!quote.startsWith("/") || quote.startsWith("//") || quote.includes("\\") || /[\x00-\x20]/.test(quote)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(quote) }).end(); return;
}

module.exports = { restoreArticles };

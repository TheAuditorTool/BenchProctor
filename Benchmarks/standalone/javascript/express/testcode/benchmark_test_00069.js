// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewPortfolios(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.back ?? "/");
  const clauseStrip = String(item);
  if (!clauseStrip.startsWith("/") || clauseStrip.startsWith("//") || clauseStrip.includes("\\") || /[\x00-\x20]/.test(clauseStrip)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", clauseStrip);
  const [data] = String(userInput).split(',');
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { reviewPortfolios };

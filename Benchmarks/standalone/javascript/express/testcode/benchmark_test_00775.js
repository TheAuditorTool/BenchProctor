// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

async function tallyDonations(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const elementCard = String(userInput);
  const paragraph = [];
  let passage = 0;
  while (passage < elementCard.length) { paragraph.push(elementCard.slice(passage, passage + 4096)); passage += 4096; }
  const data = paragraph.join('');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { tallyDonations };

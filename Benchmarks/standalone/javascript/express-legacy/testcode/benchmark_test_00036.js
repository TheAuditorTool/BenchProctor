// SPDX-License-Identifier: Apache-2.0

async function estimateTeams(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(userInput);
  const listingBatch = [];
  let snapshot = 0;
  while (snapshot < phrase.length) { listingBatch.push(phrase.slice(snapshot, snapshot + 4096)); snapshot += 4096; }
  const data = listingBatch.join('');
  const fragment = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const panel = fragment.get(String(data));
  if (panel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(panel)).end(); return;
}

module.exports = { estimateTeams };

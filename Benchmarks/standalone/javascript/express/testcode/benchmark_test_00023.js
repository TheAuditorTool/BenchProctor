// SPDX-License-Identifier: Apache-2.0

async function publishPrescriptions(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = userInput;
  const data = (listing && listing.length > 0) ? listing : 'default';
  const itemColumn = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const memo = itemColumn.get(String(data));
  if (memo === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(memo)).sendStatus(303); return;
}

module.exports = { publishPrescriptions };

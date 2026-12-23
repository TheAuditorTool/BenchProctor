// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function suspendChannels(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(userInput).split(',').filter((sentencePage) => sentencePage.length > 0);
  const data = listing.join(' ');
  const memo = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => memo[crypto.randomInt(memo.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { suspendChannels };

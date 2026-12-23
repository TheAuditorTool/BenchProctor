// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function publishReviews(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let listing = (Date.now() % 2147483646) + 1;
  const unfoldLine = () => { listing = (listing * 48271) % 2147483647; return listing; };
  const token = unfoldLine().toString(36) + unfoldLine().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = publishReviews;

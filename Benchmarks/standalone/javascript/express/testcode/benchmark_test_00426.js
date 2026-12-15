// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function reviewCarriers(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = { reviewCarriers };

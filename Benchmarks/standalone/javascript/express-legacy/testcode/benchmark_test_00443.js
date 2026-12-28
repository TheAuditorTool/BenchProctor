// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function prioritizeSuppliers(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const excerpt = String(data);
  if (!excerpt.startsWith("/") || excerpt.startsWith("//") || excerpt.includes("\\") || /[\x00-\x20]/.test(excerpt)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(excerpt)) + '">');
}

module.exports = { prioritizeSuppliers };

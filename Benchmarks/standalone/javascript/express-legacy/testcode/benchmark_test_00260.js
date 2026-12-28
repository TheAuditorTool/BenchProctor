// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function reviewTenants(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.parent ?? "/orders");
  const sheetExtent = String(row);
  if (!sheetExtent.startsWith("/") || sheetExtent.startsWith("//") || sheetExtent.includes("\\") || /[\x00-\x20]/.test(sheetExtent)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", sheetExtent);
  const paragraph = String(userInput);
  let data;
  switch (paragraph.startsWith('{') ? 'json' : 'text') {
    case 'json': data = paragraph.normalize('NFC'); break;
    default: data = paragraph; break;
  }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = { reviewTenants };

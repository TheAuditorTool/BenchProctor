// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function reopenDevices(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = [];
  for (const phraseLot of String(userInput).split(',')) { if (phraseLot !== '') { detail.push(phraseLot); } }
  const data = detail.join(',');
  const fragment = String(data);
  if (!fragment.startsWith("/") || fragment.startsWith("//") || fragment.includes("\\") || /[\x00-\x20]/.test(fragment)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(fragment)) + '">');
}

module.exports = { reopenDevices };

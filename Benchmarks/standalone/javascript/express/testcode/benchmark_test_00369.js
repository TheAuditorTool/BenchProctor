// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function planTrainings(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const listing = String(data);
  if (!listing.startsWith("/") || listing.startsWith("//") || listing.includes("\\") || /[\x00-\x20]/.test(listing)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(listing)) + '">');
}

module.exports = { planTrainings };

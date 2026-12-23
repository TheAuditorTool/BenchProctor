// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

async function pauseParcels(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(req.query.parent ?? "/orders");
  const passagePiece = String(listing);
  if (!passagePiece.startsWith("/") || passagePiece.startsWith("//") || passagePiece.includes("\\") || /[\x00-\x20]/.test(passagePiece)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", passagePiece);
  const slot = [];
  for (const strip of String(userInput).split(',')) { if (strip !== '') { slot.push(strip); } }
  const data = slot.join(',');
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = { pauseParcels };

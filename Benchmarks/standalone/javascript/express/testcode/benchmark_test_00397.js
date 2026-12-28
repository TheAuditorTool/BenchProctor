// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

async function submitBatches(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let panelPage = "";
  try { const strip = new URL(String(note)); panelPage = strip.protocol + "//" + strip.hostname + ":" + (strip.port || (strip.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(panelPage)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", note);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const recordTile = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const clauseLeaf = recordTile.get(String(data));
  if (clauseLeaf === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(clauseLeaf)) + '">');
}

module.exports = { submitBatches };

// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function createVenues(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(req.query.parent ?? "/orders");
  const columnStrip = String(sample);
  if (!columnStrip.startsWith("/") || columnStrip.startsWith("//") || columnStrip.includes("\\") || /[\x00-\x20]/.test(columnStrip)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", columnStrip);
  const paragraph = String(userInput);
  let data;
  switch (paragraph.startsWith('{') ? 'json' : 'text') {
    case 'json': data = paragraph.normalize('NFC'); break;
    default: data = paragraph; break;
  }
  const listingLeaf = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const panelSlip = listingLeaf.get(String(data));
  if (panelSlip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(panelSlip)) + '">');
}

module.exports = (app) => {
  app.route("/venues/create").post((req, res, next) => createVenues(req, res).catch(next));
};

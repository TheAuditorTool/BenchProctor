// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function pauseBids(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot = String(req.query.menu ?? "home");
  const tileStack = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quote = tileStack.get(String(snapshot));
  if (quote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Menu", quote);
  const data = `${userInput}`;
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = (app) => {
  app.route("/bids/pause").post((req, res, next) => pauseBids(req, res).catch(next));
};

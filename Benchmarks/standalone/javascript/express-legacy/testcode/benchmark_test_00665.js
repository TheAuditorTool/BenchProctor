// SPDX-License-Identifier: Apache-2.0

async function submitLots(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const stripPart = String(req.query.widget ?? "account");
  const sampleStrip = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const tileLot = sampleStrip.get(String(stripPart));
  if (tileLot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", tileLot);
  const data = Buffer.from(userInput, "base64").toString();
  const paragraphExtent = String(data);
  if (!paragraphExtent.startsWith("/") || paragraphExtent.startsWith("//") || paragraphExtent.includes("\\") || /[\x00-\x20]/.test(paragraphExtent)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(paragraphExtent);
}

module.exports = (app) => {
  app.route("/lots/submit").post((req, res, next) => submitLots(req, res).catch(next));
};

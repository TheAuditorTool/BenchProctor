// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function settleCampaigns(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.chapter ?? "intro");
  const paragraphStrip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(notice));
  res.set("X-Chapter", paragraphStrip);
  const strip = [];
  for (const tile of String(userInput).split(',')) { if (tile !== '') { strip.push(tile); } }
  const data = strip.join(',');
  const entry = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraphExtent = entry.get(String(data));
  if (paragraphExtent === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(paragraphExtent)).hostname);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/campaigns/settle").post((req, res, next) => settleCampaigns(req, res).catch(next));
};

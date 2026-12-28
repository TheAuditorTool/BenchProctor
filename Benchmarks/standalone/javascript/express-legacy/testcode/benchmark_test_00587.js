// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function restorePlans(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunkRecord = String(req.query.source ?? "catalog");
  const sheetPage = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const postingPage = sheetPage.get(String(chunkRecord));
  if (postingPage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Source", postingPage);
  const data = decodeURIComponent(userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/plans/restore").post((req, res, next) => restorePlans(req, res).catch(next));
};

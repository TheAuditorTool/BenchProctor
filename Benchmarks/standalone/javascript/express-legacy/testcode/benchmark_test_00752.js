// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pauseProposals(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.source ?? "catalog");
  const titleSlip = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sentence = titleSlip.get(String(entry));
  if (sentence === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Source", sentence);
  const data = decodeURIComponent(userInput);
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/proposals/pause").post((req, res, next) => pauseProposals(req, res).catch(next));
};

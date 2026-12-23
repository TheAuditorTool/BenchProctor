// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function assignCampaigns(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = String(req.query.topic ?? "start");
  const draftEntry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(segment));
  res.set("X-Topic", draftEntry);
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(userInput), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/campaigns/assign").post(assignCampaigns);
};

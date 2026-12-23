// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function restoreChannels(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let feedOrigin = "";
  try { const feedTarget = new URL(String(feedParam)); feedOrigin = feedTarget.protocol + "//" + feedTarget.hostname + ":" + (feedTarget.port || (feedTarget.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(feedOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const fragment = String(userInput).split(',').filter((cardEntry) => cardEntry.length > 0);
  const data = fragment.join(' ');
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/channels/restore").post((req, res, next) => restoreChannels(req, res).catch(next));
};

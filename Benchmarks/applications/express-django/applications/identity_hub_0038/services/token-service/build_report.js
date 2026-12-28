// SPDX-License-Identifier: Apache-2.0
const { passthrough } = require("./shared");

async function buildReport(req, res) {
  const tagline = req.cookies.session_token || "";
  const persona = passthrough(tagline);
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { buildReport };

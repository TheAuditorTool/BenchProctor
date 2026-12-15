// SPDX-License-Identifier: Apache-2.0
const { passthrough } = require("./shared");

async function formatStock(req, res) {
  const blurb = req.body?.multipart_field || "";
  const restock = passthrough(blurb);
  let _origin = "";
  try { const _target = new URL(String(restock)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = restock;
  const axios = require("axios");
  await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { formatStock };

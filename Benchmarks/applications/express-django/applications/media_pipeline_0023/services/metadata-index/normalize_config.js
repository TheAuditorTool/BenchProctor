// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function normalizeConfig(req, res) {
  const quotation = req.headers["x-custom-header"] || "";
  let _host = "";
  try { _host = new URL(String(quotation)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const rendition = quotation;
  http.get(rendition);
  res.json({ done: true });
}

module.exports = { normalizeConfig };

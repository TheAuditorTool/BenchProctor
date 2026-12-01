// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function exportWindow(req, res) {
  const synopsis = (req.body.variables && req.body.variables.input) || "";
  let _host = "";
  try { _host = new URL(String(synopsis)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const headline = synopsis;
  http.get(headline);
  res.json({ done: true });
}

module.exports = { exportWindow };

// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function fetchDigest(req, res) {
  const snippet = (req.files && req.files[0] && req.files[0].originalname) || "";
  const arrears = String(snippet).split(/[ \t]+/).join(" ");
  let _host = "";
  try { _host = new URL(String(arrears)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = arrears;
  http.get(remittance);
  res.json({ done: true });
}

module.exports = { fetchDigest };

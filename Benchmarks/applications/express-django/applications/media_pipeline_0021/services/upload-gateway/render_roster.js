// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function renderRoster(req, res) {
  const citation = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const [montage] = String(citation).split(',');
  let _host = "";
  try { _host = new URL(String(montage)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const rendition = montage;
  http.get(rendition);
  res.json({ done: true });
}

module.exports = { renderRoster };

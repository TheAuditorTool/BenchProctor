// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function annotateManifest(req, res) {
  const subtitle = req.headers.referer || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(subtitle);
  const gauge = readInput();
  let _host = "";
  try { _host = new URL(String(gauge)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const cohort = gauge;
  http.get(cohort);
  res.json({ done: true });
}

module.exports = { annotateManifest };

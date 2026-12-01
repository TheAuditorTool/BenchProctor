// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function buildCheckpoint(req, res) {
  const caption = req.body || "";
  let gauge;
  try { gauge = JSON.parse(caption).value || caption; }
  catch (e) { gauge = caption; }
  let _host = "";
  try { _host = new URL(String(gauge)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const cohort = gauge;
  http.get(cohort);
  res.json({ done: true });
}

module.exports = { buildCheckpoint };

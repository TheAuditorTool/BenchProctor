// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function auditSchedule(req, res) {
  const synopsis = req.body?.multipart_field || "";
  let citation;
  const onInput = (v) => { citation = v; };
  onInput(synopsis);
  let _host = "";
  try { _host = new URL(String(citation)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = citation;
  http.get(preface);
  res.json({ done: true });
}

module.exports = { auditSchedule };

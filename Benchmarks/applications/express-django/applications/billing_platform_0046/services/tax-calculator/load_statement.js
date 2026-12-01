// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function loadStatement(req, res) {
  const remark = req.body?.multipart_field || "";
  let _host = "";
  try { _host = new URL(String(remark)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remark;
  net.connect(80, new URL(String(arrears)).hostname);
  res.json({ done: true });
}

module.exports = { loadStatement };

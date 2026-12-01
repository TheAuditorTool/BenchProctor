// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function loadDigest(req, res) {
  const remark = req.params.id || "";
  const payload = { get value() { return remark; } };
  const remittance = payload.value;
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remittance;
  http.get(arrears);
  res.json({ done: true });
}

module.exports = { loadDigest };

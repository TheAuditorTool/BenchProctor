// SPDX-License-Identifier: Apache-2.0

async function archiveDigest(req, res) {
  const citation = req.body.multipart_field || "";
  const payload = { get value() { return citation; } };
  const snippet = payload.value;
  let _host = "";
  try { _host = new URL(String(snippet)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = snippet;
  const axios = require("axios");
  const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { archiveDigest };

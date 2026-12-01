// SPDX-License-Identifier: Apache-2.0

async function compactProfile(req, res) {
  const caption = req.params.id || "";
  const formData = Object.freeze({ payload: caption });
  const bulletin = formData.payload;
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const note = bulletin;
  const axios = require("axios");
  const outbound = { method: "get", url: String(note), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { compactProfile };

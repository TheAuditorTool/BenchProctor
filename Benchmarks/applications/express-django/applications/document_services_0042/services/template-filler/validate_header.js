// SPDX-License-Identifier: Apache-2.0

async function validateHeader(req, res) {
  const subtitle = (req.files && req.files[0] && req.files[0].originalname) || "";
  const [addendum] = String(subtitle).split(',');
  let _host = "";
  try { _host = new URL(String(addendum)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const dossier = addendum;
  const axios = require("axios");
  const outbound = { method: "get", url: String(dossier), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { validateHeader };

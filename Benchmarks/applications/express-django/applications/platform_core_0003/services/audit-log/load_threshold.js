// SPDX-License-Identifier: Apache-2.0

async function loadThreshold(req, res) {
  const excerpt = req.body?.field || "";
  const persona = decodeURIComponent(excerpt);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}

module.exports = { loadThreshold };

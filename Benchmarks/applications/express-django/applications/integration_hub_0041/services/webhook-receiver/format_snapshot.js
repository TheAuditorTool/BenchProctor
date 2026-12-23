// SPDX-License-Identifier: Apache-2.0

async function formatSnapshot(req, res) {
  const synopsis = req.headers["x-forwarded-for"] || "";
  const parts = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}

module.exports = { formatSnapshot };

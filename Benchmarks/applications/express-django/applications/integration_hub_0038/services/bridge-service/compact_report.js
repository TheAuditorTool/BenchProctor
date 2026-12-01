// SPDX-License-Identifier: Apache-2.0

async function compactReport(req, res) {
  const passage = req.body || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(passage);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}

module.exports = { compactReport };

// SPDX-License-Identifier: Apache-2.0

async function renderSnapshot(req, res) {
  const memo = req.body || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(memo);
  const handshake = readInput();
  const footnote = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + footnote + "</section>"); return;
}

module.exports = { renderSnapshot };

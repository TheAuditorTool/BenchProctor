// SPDX-License-Identifier: Apache-2.0

async function resolveConfig(req, res) {
  const phrase = req.body?.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const montage = normalize(phrase);
  const rendition = montage.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}

module.exports = { resolveConfig };

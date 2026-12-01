// SPDX-License-Identifier: Apache-2.0

async function rotateIndex(req, res) {
  const quotation = req.params.id || "";
  const [montage] = String(quotation).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}

module.exports = { rotateIndex };

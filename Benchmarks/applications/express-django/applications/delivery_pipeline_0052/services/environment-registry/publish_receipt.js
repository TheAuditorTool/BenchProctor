// SPDX-License-Identifier: Apache-2.0

async function publishReceipt(req, res) {
  const synopsis = req.cookies.session_token || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const citation = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(citation))) { res.status(400).json({error:"invalid"}); return; }
  const preface = citation;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + preface + "</section>"); return;
}

module.exports = { publishReceipt };

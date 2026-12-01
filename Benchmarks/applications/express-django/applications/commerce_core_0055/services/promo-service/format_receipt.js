// SPDX-License-Identifier: Apache-2.0

async function formatReceipt(req, res) {
  const transcript = req.headers.authorization || "";
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const voucher = backorder;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + voucher + "</section>"); return;
}

module.exports = { formatReceipt };

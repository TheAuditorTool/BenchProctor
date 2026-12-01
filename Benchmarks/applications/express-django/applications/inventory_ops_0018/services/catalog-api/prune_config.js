// SPDX-License-Identifier: Apache-2.0

async function pruneConfig(req, res) {
  const transcript = req.query.id || "";
  const backorder = transcript != null ? transcript : '';
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + restock + "</section>"); return;
}

module.exports = { pruneConfig };

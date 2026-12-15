// SPDX-License-Identifier: Apache-2.0

async function mergeConfig(req, res) {
  const quotation = req.body.payload || "";
  const [remittance] = String(quotation).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  const dunning = remittance;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + dunning + "</section>"); return;
}

module.exports = { mergeConfig };

// SPDX-License-Identifier: Apache-2.0

async function collectPolicy(req, res) {
  const transcript = req.params.id || "";
  const disbursement = transcript != null ? transcript : '';
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + disbursement + "</section>"); return;
}

module.exports = { collectPolicy };

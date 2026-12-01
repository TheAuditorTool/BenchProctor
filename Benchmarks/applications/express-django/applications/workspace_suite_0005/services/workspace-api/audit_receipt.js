// SPDX-License-Identifier: Apache-2.0

async function auditReceipt(req, res) {
  const citation = req.body.payload || "";
  let snippet;
  try { snippet = JSON.parse(citation).value || ""; }
  catch (e) { snippet = String(citation); }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + snippet + "</section>"); return;
}

module.exports = { auditReceipt };

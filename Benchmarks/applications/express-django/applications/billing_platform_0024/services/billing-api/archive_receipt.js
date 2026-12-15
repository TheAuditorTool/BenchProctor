// SPDX-License-Identifier: Apache-2.0

async function archiveReceipt(req, res) {
  const quotation = req.body.payload || "";
  const [remittance] = String(quotation).split(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}

module.exports = { archiveReceipt };

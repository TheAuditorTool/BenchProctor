// SPDX-License-Identifier: Apache-2.0

async function summarizeReceipts(req, res) {
  const userInput = req.body || "";
  const topic = String(userInput).split(',').filter((textRow) => textRow.length > 0);
  const data = topic.join(' ');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { summarizeReceipts };

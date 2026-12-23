// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const { sanitizeHtml } = require("./shared");

async function resolveConfig(req, res) {
  const transcript = req.body?.payload || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const ledger = nodeUtil.format("%s", transcript);
  const remittance = sanitizeHtml(ledger);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}

module.exports = { resolveConfig };

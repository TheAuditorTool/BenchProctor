// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function fetchDunning(req, res) {
  const snippet = req.body?.payload || "";
  const trim = (v) => String(v).trim();
  const arrears = trim(snippet);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + escapeHtml(arrears) + "</section>"); return;
}

module.exports = { fetchDunning };

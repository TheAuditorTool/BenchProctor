// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function BenchmarkTest00037(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + escapeHtml(data) + "</section>"); return;
}

module.exports = { BenchmarkTest00037 };

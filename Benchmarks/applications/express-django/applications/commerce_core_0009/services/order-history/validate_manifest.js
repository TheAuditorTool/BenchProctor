// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function validateManifest(req, res) {
  const paragraph = req.cookies.session_token || "";
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + escapeHtml(backorder) + "</section>"); return;
}

module.exports = { validateManifest };

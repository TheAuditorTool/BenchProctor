// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function summarizeWindow(req, res) {
  const phrase = req.body || "";
  const parts = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const backorder = parts.join(',');
  const restock = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: restock });
  res.send(page);
}

module.exports = { summarizeWindow };

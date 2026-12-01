// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function renderSummary(req, res) {
  const note = req.headers.referer || "";
  const trim = (v) => String(v).trim();
  const ledger = trim(note);
  const disbursement = ledger.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: disbursement });
  res.send(page);
}

module.exports = { renderSummary };

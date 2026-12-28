// SPDX-License-Identifier: Apache-2.0

async function annotateReport(req, res) {
  const notice = req.headers.referer || "";
  const parts = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  const ledger = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: ledger });
  res.send(page);
}

module.exports = { annotateReport };

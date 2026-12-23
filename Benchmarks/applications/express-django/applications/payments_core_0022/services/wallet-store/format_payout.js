// SPDX-License-Identifier: Apache-2.0

async function formatPayout(req, res) {
  const subject = req.body.payload || "";
  const [ledger] = String(subject).split(',');
  const disbursement = ledger.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: disbursement });
  res.send(page);
}

module.exports = { formatPayout };

// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

async function loadManifest(req, res) {
  const wording = req.body?.payload || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const ledger = String(wording).replace(/\u0000/g, "");
  const disbursement = sanitizeHtml(ledger);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: disbursement });
  res.send(page);
}

module.exports = { loadManifest };

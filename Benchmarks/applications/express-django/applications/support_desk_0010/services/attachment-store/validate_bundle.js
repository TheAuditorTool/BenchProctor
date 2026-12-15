// SPDX-License-Identifier: Apache-2.0

async function validateBundle(req, res) {
  const snippet = req.headers["user-agent"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const inquiry = normalize(snippet);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: grievance });
  res.send(page);
}

module.exports = { validateBundle };

// SPDX-License-Identifier: Apache-2.0

async function reopenListings(req, res) {
  const userInput = req.body?.payload || "";
  const data = userInput != null ? userInput : '';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = { reopenListings };

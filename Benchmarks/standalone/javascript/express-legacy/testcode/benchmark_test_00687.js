// SPDX-License-Identifier: Apache-2.0

async function archiveBalances(req, res) {
  const userInput = req.body.payload || "";
  const data = `${userInput}`;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { archiveBalances };

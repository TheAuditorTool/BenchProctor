// SPDX-License-Identifier: Apache-2.0

async function archiveSuppliers(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { archiveSuppliers };

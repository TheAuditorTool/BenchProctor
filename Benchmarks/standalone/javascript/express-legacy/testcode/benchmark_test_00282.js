// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function approveRentals(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(data) });
  res.send(page);
}

module.exports = { approveRentals };

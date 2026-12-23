// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function notifyRentals(req, res) {
  const userInput = req.headers.referer || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { notifyRentals };

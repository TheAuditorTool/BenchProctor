// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function settleWarehouses(req, res) {
  const userInput = req.headers.referer || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = { settleWarehouses };

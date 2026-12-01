// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function pruneHeader(req, res) {
  const quotation = req.headers["user-agent"] || "";
  const montage = String(quotation).replace(/\u0000/g, "");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
  res.send(page);
}

module.exports = { pruneHeader };

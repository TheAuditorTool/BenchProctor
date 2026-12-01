// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function resolveRoster(req, res) {
  const footnote = req.headers.referer || "";
  const bulletin = String(footnote).split(/[ \t]+/).join(" ");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
  res.send(page);
}

module.exports = { resolveRoster };

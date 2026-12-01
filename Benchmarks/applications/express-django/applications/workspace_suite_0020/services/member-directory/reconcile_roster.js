// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reconcileRoster(req, res) {
  const heading = req.body || "";
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const excerpt = tokens.join(' ');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: excerpt });
  res.send(page);
}

module.exports = { reconcileRoster };

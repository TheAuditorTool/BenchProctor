// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");

async function buildDigest(req, res) {
  const headline = req.params.id || "";
  const verdict = nodeUtil.format("%s", headline);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
  res.send(page);
}

module.exports = { buildDigest };

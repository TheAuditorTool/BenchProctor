// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function mergeSummary(req, res) {
  const subject = req.params.id || "";
  const persona = decodeURIComponent(subject);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: persona });
  res.send(page);
}

module.exports = { mergeSummary };

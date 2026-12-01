// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function verifyCanary(req, res) {
  const note = req.body?.field || "";
  const footnote = note != null ? note : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: footnote });
  res.send(page);
}

module.exports = { verifyCanary };

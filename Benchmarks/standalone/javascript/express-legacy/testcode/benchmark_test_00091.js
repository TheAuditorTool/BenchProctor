// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function BenchmarkTest00091(req, res) {
  const userInput = req.cookies.session_token || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  res.send(page);
}

module.exports = { BenchmarkTest00091 };

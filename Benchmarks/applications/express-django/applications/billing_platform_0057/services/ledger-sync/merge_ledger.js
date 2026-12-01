// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");

async function mergeLedger(req, res) {
  const caption = req.cookies.session_token || "";
  const remittance = nodeUtil.format("%s", caption);
  const dunning = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dunning });
  res.send(page);
}

module.exports = { mergeLedger };

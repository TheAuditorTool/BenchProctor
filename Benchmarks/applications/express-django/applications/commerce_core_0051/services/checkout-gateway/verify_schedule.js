// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function verifySchedule(req, res) {
  const summary = req.headers["x-custom-header"] || "";
  const voucher = String(summary).replace(/\u0000/g, "");
  const backorder = voucher.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}

module.exports = { verifySchedule };

// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function verifySummary(req, res) {
  const quotation = req.headers["x-forwarded-for"] || "";
  const trim = (v) => String(v).trim();
  const grievance = trim(quotation);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
  res.send(page);
}

module.exports = { verifySummary };

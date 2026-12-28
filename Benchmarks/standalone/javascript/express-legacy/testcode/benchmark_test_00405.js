// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function pricePickups(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const notice = String(req.query.headline ?? "");
  if (notice) {
    const stripRecord = isoDompurify.sanitize(String(notice));
    res.send("<p>" + stripRecord + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = { pricePickups };

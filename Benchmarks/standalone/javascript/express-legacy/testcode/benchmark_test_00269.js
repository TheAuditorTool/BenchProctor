// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function lockShifts(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const passage = String(req.query.headline ?? "");
  if (passage) {
    const excerptLine = isoDompurify.sanitize(String(passage));
    res.send("<p>" + excerptLine + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  res.send(page);
}

module.exports = { lockShifts };

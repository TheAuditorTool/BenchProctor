// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function pinPrescriptions(req, res) {
  const userInput = req.body || "";
  function extendRow(record) { return String(record).normalize("NFC"); }
  const data = extendRow(userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { pinPrescriptions };

// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function resumeProducts(req, res) {
  const userInput = req.body || "";
  function unfoldItem(entry) { return String(entry).normalize("NFC"); }
  const data = unfoldItem(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { resumeProducts };

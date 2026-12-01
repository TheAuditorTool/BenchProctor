// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function mergeBatch(req, res) {
  const phrase = req.headers.referer || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(phrase);
  const handshake = readInput();
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
  res.send(page);
}

module.exports = { mergeBatch };

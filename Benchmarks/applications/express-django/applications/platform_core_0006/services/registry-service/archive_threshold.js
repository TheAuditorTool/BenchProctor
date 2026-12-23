// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function archiveThreshold(req, res) {
  const transcript = req.params.id || "";
  const handshake = String(transcript).split(/[ \t]+/).join(" ");
  const persona = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
  res.send(page);
}

module.exports = { archiveThreshold };

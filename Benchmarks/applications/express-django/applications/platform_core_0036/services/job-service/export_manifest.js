// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function exportManifest(req, res) {
  const blurb = req.headers["user-agent"] || "";
  const handshake = String(blurb).replace(/\u0000/g, "");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(handshake)) });
  res.send(page);
}

module.exports = { exportManifest };

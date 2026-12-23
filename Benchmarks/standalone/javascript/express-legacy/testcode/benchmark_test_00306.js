// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function publishRosters(req, res) {
  const userInput = req.params.id || "";
  const listing = [];
  for (const contentLine of String(userInput).split(',')) { if (contentLine !== '') { listing.push(contentLine); } }
  const data = listing.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = { publishRosters };

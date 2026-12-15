// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function listDevices(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = { listDevices };

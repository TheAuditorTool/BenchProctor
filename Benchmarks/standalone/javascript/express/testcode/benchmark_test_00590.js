// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function duplicateJobs(req, res) {
  const userInput = req.body?.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = { duplicateJobs };

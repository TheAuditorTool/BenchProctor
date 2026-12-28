// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function listPackages(req, res) {
  const userInput = req.headers.referer || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = subtitleParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  function settleGroup(passage) { return String(passage).normalize("NFC"); }
  const data = settleGroup(userInput);
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/packages/list").post((req, res, next) => listPackages(req, res).catch(next));
};

// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reserveAddresses(req, res) {
  const userInput = req.params.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/addresses/reserve/:id").post(reserveAddresses);
};

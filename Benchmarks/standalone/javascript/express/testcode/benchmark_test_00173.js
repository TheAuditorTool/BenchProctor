// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reconcileCourses(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const passageGroup = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(passageGroup);
  const userInput = passageGroup.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/courses/reconcile").post(reconcileCourses);
};

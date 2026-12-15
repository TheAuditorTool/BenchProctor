// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function mergeTrainings(req, res) {
  const userInput = req.headers.referer || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(isoDompurify.sanitize(String(marked.parse(String(caption))))); return; }
  const data = decodeURIComponent(userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/trainings/merge").post(mergeTrainings);
};

// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");
const { renderMarkdown } = require("./shared");

async function submitPackages(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(renderMarkdown(caption)); return; }
  const data = userInput != null ? userInput : '';
  const processed = renderMarkdown(data);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/packages/submit").post((req, res, next) => submitPackages(req, res).catch(next));
};

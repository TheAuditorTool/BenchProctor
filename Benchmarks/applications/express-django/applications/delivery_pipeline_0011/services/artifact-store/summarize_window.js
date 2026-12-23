// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const zod = require("zod");
const { sanitizeHtml } = require("./shared");

async function summarizeWindow(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const phrase = nodeUtil.format("%s", passage);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(phrase)) });
  res.send(page);
}

module.exports = { summarizeWindow };

// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");
const zod = require("zod");

async function enrichReport(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const cohort = parts.join(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: cohort });
  res.send(page);
}

module.exports = { enrichReport };

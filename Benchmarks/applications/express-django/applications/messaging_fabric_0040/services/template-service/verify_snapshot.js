// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");
const zod = require("zod");

async function verifySnapshot(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const bulletin = lines.join("\n");
  const notice = isoDompurify.sanitize(String(marked.parse(String(bulletin))));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(notice)) });
  res.send(page);
}

module.exports = { verifySnapshot };

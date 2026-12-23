// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const zod = require("zod");

async function publishHeader(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(blurb).split("\n").forEach(collect);
  const inquiry = lines.join("\n");
  const grievance = isoDompurify.sanitize(String(inquiry));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: grievance });
  res.send(page);
}

module.exports = { publishHeader };

// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const zod = require("zod");

async function validateHeader(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const grievance = Buffer.from(wording, "hex").toString();
  const inquiry = isoDompurify.sanitize(String(marked.parse(String(grievance))));
  res.send("<div>" + inquiry + "</div>");
}

module.exports = { validateHeader };

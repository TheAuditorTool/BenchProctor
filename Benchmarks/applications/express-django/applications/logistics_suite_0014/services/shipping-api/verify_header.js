// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const zod = require("zod");

async function verifyHeader(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const _raw = transcript;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  const _clean = isoDompurify.sanitize(String(parcel));
  const consignment = _clean;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
  res.send(page);
}

module.exports = { verifyHeader };

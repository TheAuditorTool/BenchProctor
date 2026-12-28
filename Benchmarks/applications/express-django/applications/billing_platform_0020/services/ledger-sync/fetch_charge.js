// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");
const zod = require("zod");

async function fetchCharge(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  function normalize(value) { return String(value).normalize("NFC"); }
  const remittance = normalize(phrase);
  const arrears = isoDompurify.sanitize(String(remittance));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: arrears });
  res.send(page);
}

module.exports = { fetchCharge };

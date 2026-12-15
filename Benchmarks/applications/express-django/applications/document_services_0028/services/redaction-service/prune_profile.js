// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");

async function pruneProfile(req, res) {
  const note = req.headers["x-custom-header"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const addendum = nodeUtil.format("%s", note);
  const _clean = isoDompurify.sanitize(String(addendum));
  const dossier = _clean;
  res.send("<div>" + dossier + "</div>");
}

module.exports = { pruneProfile };

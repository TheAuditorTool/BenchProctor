// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function archiveRoster(req, res) {
  const preface = req.query.id || "";
  const handshake = decodeURIComponent(preface);
  const _clean = isoDompurify.sanitize(handshake);
  const paragraph = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + paragraph + "</section>"); return;
}

module.exports = { archiveRoster };

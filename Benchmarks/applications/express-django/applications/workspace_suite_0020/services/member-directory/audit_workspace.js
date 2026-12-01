// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function auditWorkspace(req, res) {
  const heading = req.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const excerpt = trim(heading);
  const _clean = isoDompurify.sanitize(excerpt);
  const snippet = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: snippet });
  res.send(page);
}

module.exports = { auditWorkspace };

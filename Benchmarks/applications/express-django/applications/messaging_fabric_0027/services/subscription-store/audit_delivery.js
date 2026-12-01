// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function auditDelivery(req, res) {
  const memo = req.params.id || "";
  const [bulletin] = String(memo).split(',');
  const _clean = isoDompurify.sanitize(bulletin);
  const passage = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: passage });
  res.send(page);
}

module.exports = { auditDelivery };

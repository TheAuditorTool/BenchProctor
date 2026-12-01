// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function exportWindow(req, res) {
  const phrase = req.query.id || "";
  const parcel = nodeUtil.format("%s", phrase);
  const _clean = isoDompurify.sanitize(parcel);
  const consignment = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: consignment });
  res.send(page);
}

module.exports = { exportWindow };

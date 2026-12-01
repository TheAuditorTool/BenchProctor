// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function publishShipment(req, res) {
  const preface = req.body || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(preface);
  const parcel = readInput();
  const consignment = isoDompurify.sanitize(marked.parse(parcel));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: consignment });
  res.send(page);
}

module.exports = { publishShipment };

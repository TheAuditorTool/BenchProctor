// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function buildManifest(req, res) {
  const headline = process.env.DELIVERY_INPUT_0050 || "";
  const blurb = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", headline);
  const notice = "/var/app/data/" + path.basename(blurb);
  fs.unlinkSync(notice);
  res.json({ done: true });
}

module.exports = { buildManifest };

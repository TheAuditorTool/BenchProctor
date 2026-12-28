// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function annotatePolicy(req, res) {
  const transcript = req.headers.authorization || "";
  const [backorder] = String(transcript).split(',');
  const voucher = "/var/app/data/" + path.basename(backorder);
  fs.createReadStream(voucher).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { annotatePolicy };

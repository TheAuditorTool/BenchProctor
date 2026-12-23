// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function collectHeader(req, res) {
  const paragraph = req.query.id || "";
  const backorder = String(paragraph).split(",").map((part) => part.trim()).join(",");
  const voucher = "/var/app/data/" + path.basename(backorder);
  fs.createReadStream(voucher).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { collectHeader };

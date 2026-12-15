// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function loadIndex(req, res) {
  const transcript = process.env.SHIPPING_INPUT_0014 || "";
  const parcel = String(transcript).split(/[ \t]+/).join(" ");
  const consignment = "/var/app/data/" + path.basename(parcel);
  fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { loadIndex };

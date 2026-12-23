// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function buildBundle(req, res) {
  const tagline = req.headers.accept || "";
  const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
  const bulletin = payload.value;
  const subject = "/var/app/data/" + path.basename(bulletin);
  fs.createReadStream(subject).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { buildBundle };

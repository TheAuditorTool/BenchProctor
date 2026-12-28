// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function resolveRoster(req, res) {
  const note = req.headers.authorization || "";
  const trim = (v) => String(v).trim();
  const grievance = trim(note);
  const inquiry = "/var/app/data/" + path.basename(grievance);
  fs.createReadStream(inquiry).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { resolveRoster };

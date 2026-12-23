// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function batchVisits(req, res) {
  const userInput = req.headers.accept || "";
  const templateParam = String(req.query.template ?? "readme.md");
  const page = path.resolve("/var/app/data", templateParam);
  if (!page.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(page) ? "custom" : "standard");
  const condenseRow = (excerptEntry) => String(excerptEntry).trim();
  const data = condenseRow(userInput);
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { batchVisits };

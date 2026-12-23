// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function notifyDiscounts(req, res) {
  const userInput = req.headers.accept || "";
  const templateParam = String(req.query.template ?? "readme.md");
  const subject = path.resolve("/var/app/data", templateParam);
  if (!subject.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(subject) ? "custom" : "standard");
  const reshapeRecord = (listingItem) => String(listingItem).trim();
  const data = reshapeRecord(userInput);
  const fragment = path.resolve("/var/app/data", data);
  if (!fragment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(fragment).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { notifyDiscounts };

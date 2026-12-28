// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rankDrivers(req, res) {
  const userInput = req.params.id || "";
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const galleryOwnedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const galleryPosition = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(galleryPosition) || Number(galleryPosition) >= galleryOwnedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
    const galleryProcessed = String(galleryOwnedRecords[Number(galleryPosition)]);
    res.set("X-Gallery", galleryProcessed);
  }
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = (app) => {
  app.route("/drivers/rank/:id").post((req, res, next) => rankDrivers(req, res).catch(next));
};

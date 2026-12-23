// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function approveCampaigns(req, res) {
  const userInput = req.body || "";
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const column = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const fragmentRow = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(fragmentRow) || Number(fragmentRow) >= column.length) { res.status(403).json({error:"forbidden"}); return; }
    const element = String(column[Number(fragmentRow)]);
    res.set("X-Gallery", element);
  }
  const data = `${userInput}`;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = approveCampaigns;

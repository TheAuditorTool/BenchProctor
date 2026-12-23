// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function planPartners(req, res) {
  const userInput = req.body || "";
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const passage = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const memoBatch = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(memoBatch) || Number(memoBatch) >= passage.length) { res.status(403).json({error:"forbidden"}); return; }
    const paragraph = String(passage[Number(memoBatch)]);
    res.set("X-Gallery", paragraph);
  }
  const data = `${userInput}`;
  const listing = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const quote = String(data).trim();
  if (!/^[0-9]+$/.test(quote) || Number(quote) >= listing.length) { res.status(403).json({error:"forbidden"}); return; }
  const excerptPiece = String(listing[Number(quote)]);
  const recordId = Number.parseInt(String(excerptPiece), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { planPartners };

// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showBookings(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const folderOwnedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const folderPosition = String(folderParam).trim();
    if (!/^[0-9]+$/.test(folderPosition) || Number(folderPosition) >= folderOwnedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
    const folderProcessed = String(folderOwnedRecords[Number(folderPosition)]);
    res.set("X-Folder", folderProcessed);
  }
  const extentLot = String(userInput);
  const stripSlip = Object.freeze({ payload: extentLot, size: Buffer.byteLength(extentLot) });
  if (stripSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = stripSlip.payload;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
  res.json({ removed }); return;
}

module.exports = { showBookings };

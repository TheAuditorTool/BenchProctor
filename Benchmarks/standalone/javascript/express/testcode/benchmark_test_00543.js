// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function trackCollections(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const folderOwnedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const folderPosition = String(folderParam).trim();
    if (!/^[0-9]+$/.test(folderPosition) || Number(folderPosition) >= folderOwnedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
    const folderProcessed = String(folderOwnedRecords[Number(folderPosition)]);
    res.set("X-Folder", folderProcessed);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { trackCollections };

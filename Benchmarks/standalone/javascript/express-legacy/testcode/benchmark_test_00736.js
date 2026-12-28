// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const zod = require("zod");

async function rescheduleCoupons(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = String(req.query.folder ?? "");
  if (sheet) {
    const topicExtent = Number.parseInt(String(sheet), 10);
    const remark = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [topicExtent, String((req.session && req.session.user) || "")])).rows[0];
    if (!remark) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(remark.id));
  }
  const data = [String(userInput), ""].filter((summaryPiece) => summaryPiece.length > 0)[0] ?? "";
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { rescheduleCoupons };

// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const tallyCredits = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const paragraph = Number.parseInt(String(galleryParam), 10);
    const memoColumn = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [paragraph, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!memoColumn) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(memoColumn.id));
  }
  const data = `${userInput}`;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { tallyCredits };

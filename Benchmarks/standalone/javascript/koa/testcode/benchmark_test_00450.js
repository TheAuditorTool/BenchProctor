// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const pinBatches = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const chunk = String(ctx.query.workspace ?? "");
  if (chunk) {
    const passageItem = Number.parseInt(String(chunk), 10);
    const item = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [passageItem, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!item) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(item.id));
  }
  const recordId = Number.parseInt(String(userInput), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { pinBatches };

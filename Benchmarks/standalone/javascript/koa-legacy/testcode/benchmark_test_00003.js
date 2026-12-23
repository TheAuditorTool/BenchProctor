// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const cancelJobs = async (ctx) => {
  const userInput = ctx.params.id || "";
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const note = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const memoColumn = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(memoColumn) || Number(memoColumn) >= note.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const panel = String(note[Number(memoColumn)]);
    ctx.set("X-Workspace", panel);
  }
  const data = `${userInput}`;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { cancelJobs };

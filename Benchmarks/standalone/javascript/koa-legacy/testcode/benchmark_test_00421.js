// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const archiveFacilities = async (ctx) => {
  const userInput = ctx.query.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const ownedRecords = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const processed = String(ownedRecords[Number(position)]);
  const recordId = Number.parseInt(String(processed), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { archiveFacilities };

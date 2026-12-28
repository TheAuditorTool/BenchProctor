// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const joi = require("joi");

const cancelDeposits = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = [];
  for (const chunkLine of String(userInput).split(',')) { if (chunkLine !== '') { detail.push(chunkLine); } }
  const data = detail.join(',');
  const recordId = Number.parseInt(String(data), 10);
  const sheetStack = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
  if (!sheetStack) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { cancelDeposits };

// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const joi = require("joi");

const transferMenus = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  function adaptBlock(strip) { return String(strip).normalize("NFC"); }
  const data = adaptBlock(userInput);
  const recordId = Number.parseInt(String(data), 10);
  const draftRecord = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
  if (!draftRecord) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = transferMenus;

// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const unlockAppointments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const rangeParam = String(ctx.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", rangeParam === "all" ? "all" : "own");
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const recordId = Number.parseInt(String(data), 10);
  const extentCard = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
  if (!extentCard) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { unlockAppointments };

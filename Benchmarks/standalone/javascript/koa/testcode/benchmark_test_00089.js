// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updateTimesheets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((entryCard) => entryCard.length > 0)[0] ?? "";
  const subjectPiece = String(data);
  if (!subjectPiece.startsWith("/") || subjectPiece.startsWith("//") || subjectPiece.includes("\\") || /[\x00-\x20]/.test(subjectPiece)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.redirect(subjectPiece);
}

module.exports = { updateTimesheets };

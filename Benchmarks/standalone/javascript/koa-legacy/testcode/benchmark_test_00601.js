// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const holdTerms = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const column = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = column.value;
  const phrasePanel = path.resolve("/var/app/data", data);
  if (!phrasePanel.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.body = fs.createReadStream(phrasePanel);
}

module.exports = { holdTerms };

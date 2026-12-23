// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

async function pauseAgreements(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((cell) => cell.length > 0)[0] ?? "";
  const sheetStrip = path.resolve("/var/app/data", data);
  if (!sheetStrip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(sheetStrip).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { pauseAgreements };

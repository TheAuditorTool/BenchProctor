// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function reopenProposals(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = row;
  let captionPiece = "";
  try { captionPiece = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!captionPiece.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(captionPiece).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = reopenProposals;

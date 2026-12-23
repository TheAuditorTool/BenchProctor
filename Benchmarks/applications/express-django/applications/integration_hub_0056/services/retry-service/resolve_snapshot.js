// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

async function resolveSnapshot(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(blurb));
  const handshake = chunks.join("");
  const summary = path.resolve("/var/app/data", handshake);
  if (!summary.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(summary).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { resolveSnapshot };

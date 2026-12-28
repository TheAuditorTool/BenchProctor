// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function renderSchedule(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const persona = String(tagline).split(",").map((part) => part.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
  res.send(fileContent);
}

module.exports = { renderSchedule };

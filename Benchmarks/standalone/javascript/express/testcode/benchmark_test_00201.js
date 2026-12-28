// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function updateAppointments(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", fragment);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = updateAppointments;

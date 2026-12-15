// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function lockBranches(req, res) {
  const userInput = req.headers.accept || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + processed);
  res.json({ done: true });
}

module.exports = { lockBranches };

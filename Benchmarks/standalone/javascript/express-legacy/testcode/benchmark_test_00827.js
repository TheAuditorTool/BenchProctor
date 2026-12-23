// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function listMilestones(req, res) {
  const userInput = req.headers.accept || "";
  const block = String(userInput);
  const sectionBlock = [];
  let record = 0;
  while (record < block.length) { sectionBlock.push(block.slice(record, record + 4096)); record += 4096; }
  const data = sectionBlock.join('');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { listMilestones };

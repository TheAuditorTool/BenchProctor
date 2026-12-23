// SPDX-License-Identifier: Apache-2.0

async function archiveChannels(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { archiveChannels };

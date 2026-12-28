// SPDX-License-Identifier: Apache-2.0

async function summarizeSubscriptions(req, res) {
  const userInput = req.body?.item?.value || "";
  const recordField = [];
  for (const noticePanel of String(userInput).split(',')) { if (noticePanel !== '') { recordField.push(noticePanel); } }
  const data = recordField.join(',');
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { summarizeSubscriptions };

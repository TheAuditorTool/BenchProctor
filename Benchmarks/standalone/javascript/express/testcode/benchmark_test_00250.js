// SPDX-License-Identifier: Apache-2.0

async function cancelPayouts(req, res) {
  const userInput = req.params.id || "";
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { cancelPayouts };

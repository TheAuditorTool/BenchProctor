// SPDX-License-Identifier: Apache-2.0

async function settleWarehouses(req, res) {
  const userInput = req.headers.referer || "";
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { settleWarehouses };

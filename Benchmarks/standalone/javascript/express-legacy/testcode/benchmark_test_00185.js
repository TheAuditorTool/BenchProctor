// SPDX-License-Identifier: Apache-2.0

async function submitAssets(req, res) {
  const userInput = req.body.multipart_field || "";
  const card = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(card))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", card);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { submitAssets };

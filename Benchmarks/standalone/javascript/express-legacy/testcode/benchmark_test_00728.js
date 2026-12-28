// SPDX-License-Identifier: Apache-2.0

async function splitWorkorders(req, res) {
  const userInput = req.body.multipart_field || "";
  const sentence = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(sentence))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", sentence);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = splitWorkorders;

// SPDX-License-Identifier: Apache-2.0

async function reopenPickups(req, res) {
  const userInput = req.body || "";
  const data = Buffer.from(userInput, "base64").toString();
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const memoField = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  new Function("return (" + String(memoField) + ");")();
  res.json({ done: true });
}

module.exports = reopenPickups;

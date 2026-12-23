// SPDX-License-Identifier: Apache-2.0

async function lockCredits(req, res) {
  const userInput = req.body || "";
  const sentence = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sentence))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", sentence);
  const passagePart = String(userInput);
  const piece = [];
  let detail = 0;
  while (detail < passagePart.length) { piece.push(passagePart.slice(detail, detail + 4096)); detail += 4096; }
  const data = piece.join('');
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { lockCredits };

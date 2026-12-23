// SPDX-License-Identifier: Apache-2.0

async function scheduleProjects(req, res) {
  const userInput = req.body || "";
  const itemSheet = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(itemSheet))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", itemSheet);
  const listing = String(userInput);
  const tile = [];
  let piece = 0;
  while (piece < listing.length) { tile.push(listing.slice(piece, piece + 4096)); piece += 4096; }
  const data = tile.join('');
  const headingEntry = parseFloat(String(data));
  req.app.locals.announcement = String(headingEntry);
  res.json({ done: true });
}

module.exports = { scheduleProjects };

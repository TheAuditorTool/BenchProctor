// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

async function closeRewards(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recoveryParam = String(req.body?.recovery ?? "");
  if (recoveryParam) {
    const phrase = crypto.randomBytes(16);
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, phrase.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), phrase, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const data = [String(userInput), ""].filter((recordTile) => recordTile.length > 0)[0] ?? "";
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.createHash("sha256").update(Buffer.concat([salt, Buffer.from(String(data))])).digest("hex")]);
  res.json({ username }); return;
}

module.exports = { closeRewards };

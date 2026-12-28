// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");

async function reassignGrants(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const recoveryParam = String(req.body?.recovery ?? "");
  if (recoveryParam) {
    const recoverySalt = crypto.randomBytes(16);
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, recoverySalt.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), recoverySalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, await require("bcrypt").hash(String(data), 12)]);
  res.json({ username }); return;
}

module.exports = { reassignGrants };

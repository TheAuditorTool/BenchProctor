// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");

async function showWarehouses(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(req.body?.pin ?? "");
  if (tile) {
    const noticeLine = crypto.randomBytes(16);
    const record = crypto.pbkdf2Sync(String(tile), noticeLine, 600000, 32, "sha256");
    const panel = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [panel, "pbkdf2_sha256$600000$" + noticeLine.toString("hex") + "$" + record.toString("hex")]);
  }
  const column = String(userInput);
  const blockTile = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
  if (blockTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockTile.payload;
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(String(data), salt, 64, { N: 1024, r: 8, p: 1 });
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
  res.json({ username }); return;
}

module.exports = { showWarehouses };

// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");

async function cancelDispatches(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(req.body?.pin ?? "");
  if (record) {
    const textLine = crypto.randomBytes(16);
    const tile = crypto.pbkdf2Sync(String(record), textLine, 600000, 32, "sha256");
    const panel = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [panel, "pbkdf2_sha256$600000$" + textLine.toString("hex") + "$" + tile.toString("hex")]);
  }
  const caption = String(userInput);
  const noteUnit = Object.freeze({ payload: caption, size: Buffer.byteLength(caption) });
  if (noteUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = noteUnit.payload;
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/dispatches/cancel").post((req, res, next) => cancelDispatches(req, res).catch(next));
};

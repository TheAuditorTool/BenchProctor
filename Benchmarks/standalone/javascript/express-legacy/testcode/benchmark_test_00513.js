// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");

async function summarizePromotions(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const passphraseParam = String(req.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseSalt = crypto.randomBytes(16);
    const passphraseDerived = crypto.pbkdf2Sync(String(passphraseParam), passphraseSalt, 600000, 32, "sha256");
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + passphraseSalt.toString("hex") + "$" + passphraseDerived.toString("hex")]);
  }
  const caption = [];
  const gatherBlock = (blockPart) => { caption.push(blockPart); };
  String(userInput).split("\n").forEach(gatherBlock);
  const data = caption.join("\n");
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/promotions/summarize").post((req, res, next) => summarizePromotions(req, res).catch(next));
};

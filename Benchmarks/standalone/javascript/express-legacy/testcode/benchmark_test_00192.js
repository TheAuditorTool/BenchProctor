// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");

async function reopenContracts(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const passphraseParam = String(req.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseSalt = crypto.randomBytes(16);
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, passphraseSalt.toString("hex") + ":" + crypto.scryptSync(String(passphraseParam), passphraseSalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const data = userInput != null ? userInput : '';
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const phrase = await require("bcrypt").hash(peppered.toString("hex"), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, phrase]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/contracts/reopen").post((req, res, next) => reopenContracts(req, res).catch(next));
};

// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const reviewDrivers = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const passphraseParam = String(ctx.request.body?.passphrase ?? "");
  if (passphraseParam) {
    const segment = crypto.randomBytes(16);
    const panelSheet = crypto.pbkdf2Sync(String(passphraseParam), segment, 600000, 32, "sha256");
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + segment.toString("hex") + "$" + panelSheet.toString("hex")]);
  }
  const item = [];
  const combineSlip = (card) => { item.push(card); };
  String(userInput).split("\n").forEach(combineSlip);
  const data = item.join("\n");
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  ctx.body = { username }; return;
}

const router = new Router();
router.post("/drivers/review", reviewDrivers);
module.exports = router;

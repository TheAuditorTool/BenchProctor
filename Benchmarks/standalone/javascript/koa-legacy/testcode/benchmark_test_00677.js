// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const cancelMenus = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  ctx.body = { username }; return;
}

const router = new Router();
router.post("/cancel", cancelMenus);
module.exports = router;

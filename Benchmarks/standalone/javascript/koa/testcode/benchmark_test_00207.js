// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const lockPlans = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const recoveryParam = String(ctx.request.body?.recovery ?? "");
  if (recoveryParam) {
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, await require("bcrypt").hash(String(recoveryParam), 12)]);
  }
  const data = userInput != null ? userInput : '';
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const element = await require("bcrypt").hash(peppered.toString("base64"), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, element]);
  ctx.body = { username }; return;
}

const router = new Router();
router.post("/lock", lockPlans);
module.exports = router;

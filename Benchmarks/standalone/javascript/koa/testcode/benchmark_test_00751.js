// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");

const estimatePartners = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { estimatePartners };

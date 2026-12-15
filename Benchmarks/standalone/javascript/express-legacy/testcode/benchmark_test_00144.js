// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

async function prioritizePortfolios(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "base64").toString();
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/portfolios/prioritize").post((req, res, next) => prioritizePortfolios(req, res).catch(next));
};

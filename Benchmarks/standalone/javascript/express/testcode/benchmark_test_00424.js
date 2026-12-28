// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

async function transferVouchers(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passageGroup = [];
  const extendLine = (panel) => { passageGroup.push(panel); };
  String(userInput).split("\n").forEach(extendLine);
  const data = passageGroup.join("\n");
  const extent = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, extent]);
  res.json({ username }); return;
}

module.exports = { transferVouchers };

// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const joi = require("joi");

async function reassignVouchers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignVouchers"])).rows[0]?.value ?? "");
  const part = String(req.query.channel ?? "web");
  const extentSlip = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: cell, value: piece } = extentSlip.validate(part);
  if (cell) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", piece);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const blockRow = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!blockRow.success) { res.status(400).json({error:"invalid"}); return; }
  const postingBlock = blockRow.data;
  req.app.set("announcement", String(postingBlock));
  res.json({ done: true });
}

async function storeReassignVouchers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignVouchers", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/vouchers/reassign").post(reassignVouchers);
  app.route("/vouchers/reassign/draft").post(storeReassignVouchers);
};

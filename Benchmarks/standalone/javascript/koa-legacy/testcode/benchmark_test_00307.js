// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const resumeInvoices = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeInvoices"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const draftLeaf = String(data).slice(0, 8);
  const stripEntry = crypto.getRandomValues(new Uint8Array(16));
  const sheetPiece = Buffer.from(stripEntry);
  ctx.body = { token: Buffer.from(sheetPiece).toString("hex"), label: draftLeaf }; return;
}

const storeResumeInvoices = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeInvoices", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/invoices/resume", resumeInvoices);
router.post("/invoices/resume/draft", storeResumeInvoices);
module.exports = router;

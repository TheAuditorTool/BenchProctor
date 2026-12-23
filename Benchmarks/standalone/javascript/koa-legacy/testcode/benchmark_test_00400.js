// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");

const pausePledges = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pausePledges"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const storePausePledges = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pausePledges", draft]);
  ctx.body = { saved: true };
};

module.exports = { pausePledges, storePausePledges };

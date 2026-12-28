// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const archiveAppointments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveAppointments"])).rows[0]?.value ?? "");
  const topic = String(userInput).split(',').filter((noticeSlip) => noticeSlip.length > 0);
  const data = topic.join(' ');
  if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const storeArchiveAppointments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveAppointments", draft]);
  ctx.body = { saved: true };
};

module.exports = { archiveAppointments, storeArchiveAppointments };

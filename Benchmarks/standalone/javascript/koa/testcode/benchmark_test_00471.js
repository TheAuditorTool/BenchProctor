// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const mergeCoupons = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeCoupons"])).rows[0]?.value ?? "");
  const remark = String(userInput).split(',').filter((segmentField) => segmentField.length > 0);
  const data = remark.join(' ');
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const topic = '"' + cell.replace(/"/g, '""') + '"';
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + topic + ",active\r\n";
}

const storeMergeCoupons = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeCoupons", draft]);
  ctx.body = { saved: true };
};

module.exports = { mergeCoupons, storeMergeCoupons };

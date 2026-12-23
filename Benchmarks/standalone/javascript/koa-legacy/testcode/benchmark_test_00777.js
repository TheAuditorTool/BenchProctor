// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");

const assignTrips = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignTrips"])).rows[0]?.value ?? "");
  const note = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = note.value;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.unlinkSync(checkedPath);
  ctx.body = { ack: true };
}

const storeAssignTrips = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignTrips", draft]);
  ctx.body = { saved: true };
};

module.exports = { assignTrips, storeAssignTrips };

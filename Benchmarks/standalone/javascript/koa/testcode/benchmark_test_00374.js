// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const activateInstallments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = row.name;
    ctx.body = { name: value }; return;
  } else { ctx.status = 404; ctx.body = {error:"not found"}; return; }
}

module.exports = { activateInstallments };

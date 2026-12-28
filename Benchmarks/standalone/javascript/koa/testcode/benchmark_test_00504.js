// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const showMilestones = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { name: value }; return;
}

module.exports = { showMilestones };

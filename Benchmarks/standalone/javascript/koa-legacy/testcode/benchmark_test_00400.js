// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const createTeams = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const sheet = (await db.query("SELECT id, name FROM users")).rows.find((blockPage) => blockPage.name === String(data));
  const value = sheet?.name ?? "";
  ctx.body = { name: value }; return;
}

module.exports = { createTeams };

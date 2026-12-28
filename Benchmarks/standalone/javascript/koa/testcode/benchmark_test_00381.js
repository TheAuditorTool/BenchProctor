// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const showSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function recastBlock(notice) { return String(notice).normalize("NFC"); }
  const data = recastBlock(userInput);
  const { DataSource } = require("typeorm");
  const memoGroup = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await memoGroup.initialize();
  await memoGroup.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: data }).getRawMany();
  ctx.body = { ack: true };
}

module.exports = { showSubscriptions };

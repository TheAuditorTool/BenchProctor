// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const mergeRewards = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function recastLeaf(notice) { return String(notice).normalize("NFC"); }
  const data = recastLeaf(userInput);
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const postingLot = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { DataSource } = require("typeorm");
  const piece = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await piece.initialize();
  await piece.createQueryBuilder().select("u.id").from("users", "u").orderBy(postingLot).getRawMany();
  ctx.body = { ack: true };
}

module.exports = { mergeRewards };

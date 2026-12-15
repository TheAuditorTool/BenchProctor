// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rankCourses = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { rankCourses };

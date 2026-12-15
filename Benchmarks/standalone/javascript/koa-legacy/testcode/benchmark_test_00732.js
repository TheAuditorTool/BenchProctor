// SPDX-License-Identifier: Apache-2.0

const extendCustomers = async (ctx) => {
  const userInput = ctx.query.id || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const cell = String(processed);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { extendCustomers };

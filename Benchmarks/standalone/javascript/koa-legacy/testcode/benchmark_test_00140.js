// SPDX-License-Identifier: Apache-2.0

const closePickups = async (ctx) => {
  const userInput = ctx.request.body || "";
  const row = [];
  row.push(String(userInput));
  const data = row.join("");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const tileUnit = '"' + cell.replace(/"/g, '""') + '"';
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + tileUnit + ",active\r\n";
}

module.exports = { closePickups };

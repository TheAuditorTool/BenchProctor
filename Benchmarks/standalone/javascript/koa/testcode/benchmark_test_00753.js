// SPDX-License-Identifier: Apache-2.0

const rateRegistrations = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const quoted = '"' + cell.replace(/"/g, '""') + '"';
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + quoted + ",active\r\n";
}

module.exports = { rateRegistrations };

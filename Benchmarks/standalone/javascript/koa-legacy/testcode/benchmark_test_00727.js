// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const trackBookings = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { trackBookings };

// SPDX-License-Identifier: Apache-2.0

async function activateEnrollments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const element = new Map([["value", String(userInput)]]);
  const data = element.get("value") ?? "";
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { activateEnrollments };

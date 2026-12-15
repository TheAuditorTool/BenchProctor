// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const rescheduleShifts = async (ctx) => {
  const userInput = ctx.query.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = rescheduleShifts;

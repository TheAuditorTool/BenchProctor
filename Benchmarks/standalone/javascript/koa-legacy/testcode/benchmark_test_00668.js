// SPDX-License-Identifier: Apache-2.0

const trackShifts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = [String(userInput), ""].filter((cell) => cell.length > 0)[0] ?? "";
  const contentSheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(contentSheet));
  ctx.body = { ack: true };
}

module.exports = { trackShifts };

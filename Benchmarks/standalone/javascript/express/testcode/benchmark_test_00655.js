// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelVendors(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot = String(req.query.compact ?? "false");
  const memoField = ["true", "1", "yes", "on"].includes(String(snapshot).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", memoField);
  const data = String(userInput).replace(/\u0000/g, "");
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { cancelVendors };

// SPDX-License-Identifier: Apache-2.0

async function notifyMilestones(req, res) {
  const userInput = req.headers.authorization || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = notifyMilestones;

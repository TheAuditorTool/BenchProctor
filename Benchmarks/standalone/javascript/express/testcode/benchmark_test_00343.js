// SPDX-License-Identifier: Apache-2.0

async function settleProjects(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { settleProjects };

// SPDX-License-Identifier: Apache-2.0

async function schedulePrograms(req, res) {
  const userInput = req.body.multipart_field || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { schedulePrograms };

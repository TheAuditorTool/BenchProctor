// SPDX-License-Identifier: Apache-2.0

async function planDepartments(req, res) {
  const userInput = req.body?.multipart_field || "";
  const themeParam = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const chunk = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = chunk.value;
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { planDepartments };

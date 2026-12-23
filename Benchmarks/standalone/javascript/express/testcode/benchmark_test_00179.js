// SPDX-License-Identifier: Apache-2.0

async function updateCarriers(req, res) {
  const userInput = req.body?.multipart_field || "";
  const themeParam = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const field = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = field.value;
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { updateCarriers };

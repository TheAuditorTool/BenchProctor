// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function transferBenefits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.currency ?? "eur");
  res.append("Set-Cookie", "__Secure-currency=" + encodeURIComponent(String(row)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = String(userInput).split(",").map((captionGroup) => captionGroup.trim()).join(",");
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/benefits/transfer").post(transferBenefits);
};

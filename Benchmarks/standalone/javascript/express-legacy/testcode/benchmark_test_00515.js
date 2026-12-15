// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reservePartners(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/partners/reserve").post((req, res, next) => reservePartners(req, res).catch(next));
};

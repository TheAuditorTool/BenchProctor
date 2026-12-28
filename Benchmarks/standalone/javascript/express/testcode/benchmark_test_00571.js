// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function tallyDeliveries(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = portion;
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "token", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/tally").post(tallyDeliveries);
};

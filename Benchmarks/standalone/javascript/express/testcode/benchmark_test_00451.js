// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function prioritizeBranches(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const noticeBlock = String(req.query.topic ?? "start");
  const remark = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(noticeBlock));
  res.set("X-Topic", remark);
  const axios = require("axios");
  await axios.create({ baseURL: String(userInput), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/branches/prioritize").post(prioritizeBranches);
};

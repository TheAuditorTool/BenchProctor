// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listTickets(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.post(String(processed), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tickets/list").post((req, res, next) => listTickets(req, res).catch(next));
};

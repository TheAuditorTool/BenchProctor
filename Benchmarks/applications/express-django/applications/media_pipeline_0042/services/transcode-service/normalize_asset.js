// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function normalizeAsset(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(remark) });
  const rendition = options.value;
  const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
  http.get(montage);
  res.json({ done: true });
}

module.exports = { normalizeAsset };

// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function collectBatch(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  nodeSerialize.unserialize(note);
  res.json({ done: true });
}

module.exports = { collectBatch };

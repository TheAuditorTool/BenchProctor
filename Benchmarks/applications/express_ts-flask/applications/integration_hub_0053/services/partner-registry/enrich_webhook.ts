// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const enrichWebhook = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = (/^([\s\S]*)$/.exec(String(wording)) as RegExpExecArray)[1];
  const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const outbound = { method: "get", url: String(footnote), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}

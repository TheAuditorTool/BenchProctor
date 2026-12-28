// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const exportRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(snippet)]]);
  const backorder = fields.get("value") ?? "";
  const restock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  const outbound = { method: "get", url: String(restock), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}

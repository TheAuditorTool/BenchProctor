// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import axios from "axios";

export const confirmLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const memo = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const outlineRecord = memo.get(String(data));
  if (outlineRecord === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(outlineRecord), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

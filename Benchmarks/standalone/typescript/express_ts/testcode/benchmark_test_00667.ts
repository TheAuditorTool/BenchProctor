// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

const notifyAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block: string[] = [];
  block.push(String(userInput));
  const data = block.join("");
  const extentTile = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sample = extentTile.get(String(data));
  if (sample === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(sample), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

export default notifyAssets;

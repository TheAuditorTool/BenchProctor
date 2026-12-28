// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const trackAgreements = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(req.query.board ?? "status");
  const recordStack = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sentence = recordStack.get(String(cell));
  if (sentence === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Board", sentence);
  const data = [String(userInput), ""].filter((column) => column.length > 0)[0] ?? "";
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

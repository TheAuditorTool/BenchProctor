// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const updateRefunds = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const topicPart = sample.get(String(userInput));
  if (topicPart === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(topicPart)).hostname);
  res.json({ accepted: true });
}

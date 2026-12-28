// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import * as zod from "zod";

export const archiveLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const column = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const outlineTile = column.get(String(data));
  if (outlineTile === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(outlineTile)).hostname);
  res.json({ accepted: true });
}

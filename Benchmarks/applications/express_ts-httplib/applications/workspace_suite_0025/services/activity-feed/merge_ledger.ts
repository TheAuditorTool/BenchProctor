// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const mergeLedger = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (await shared.mq.receive("app-events"));
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(excerpt).split("\n").forEach(collect);
  const summary: string = lines.join("\n");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const quotation = destinations.get(String(summary));
  if (quotation === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(quotation), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const rankCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = String(req.query.chapter ?? "intro");
  const snapshotUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(chunk));
  res.set("X-Chapter", snapshotUnit);
  function settleRow(summary: string): string { return summary.normalize("NFC"); }
  const data: string = settleRow(userInput);
  const notice = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const item = notice.get(String(data));
  if (item === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(item), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

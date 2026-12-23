// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import axios from "axios";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const backorder: string = shared.passthrough(snippet);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const restock = destinations.get(String(backorder));
  if (restock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

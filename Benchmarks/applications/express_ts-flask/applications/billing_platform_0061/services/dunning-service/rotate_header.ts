// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const rotateHeader = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.cookies?.session_token as string) || "";
  const remittance: string = shared.passthrough(footnote);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const arrears = destinations.get(String(remittance));
  if (arrears === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(arrears), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

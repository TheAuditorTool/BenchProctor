// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const loadConfig = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.multipart_field as string) || "";
  const _mod = await import("./shared.mjs");
  const remittance: string = _mod.passthrough(citation);
  http.get(remittance);
  res.json({ accepted: true });
}

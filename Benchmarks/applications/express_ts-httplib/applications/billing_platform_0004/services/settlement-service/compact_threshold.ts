// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactThreshold = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(citation);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}

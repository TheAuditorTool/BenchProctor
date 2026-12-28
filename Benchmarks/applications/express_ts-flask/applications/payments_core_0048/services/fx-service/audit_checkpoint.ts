// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.params.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const disbursement: string = normalize(tagline);
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + disbursement + "</div>");
}

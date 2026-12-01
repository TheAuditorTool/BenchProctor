// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeHeader = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const inquiry: string = normalize(transcript);
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  res.send("<div>" + grievance + "</div>");
}

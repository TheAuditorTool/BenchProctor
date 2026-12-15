// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const verifyLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const preface = persona;
  res.send("<div>" + preface + "</div>");
}

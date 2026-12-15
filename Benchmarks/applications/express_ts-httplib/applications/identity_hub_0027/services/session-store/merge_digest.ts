// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const excerpt = persona;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + excerpt + "</section>"); return;
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditDigest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.referer as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const footnote = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + footnote + "</section>"); return;
}

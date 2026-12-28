// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const verifyToken = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["x-forwarded-for"] as string) || "";
  const parts: string[] = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const transcript = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + transcript + "</div>");
}

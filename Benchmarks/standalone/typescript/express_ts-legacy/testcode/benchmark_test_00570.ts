// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const outline = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", outline);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + processed + "</div>");
}

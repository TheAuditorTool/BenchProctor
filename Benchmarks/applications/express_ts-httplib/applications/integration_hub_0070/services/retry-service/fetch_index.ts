// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchIndex = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(handshake).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

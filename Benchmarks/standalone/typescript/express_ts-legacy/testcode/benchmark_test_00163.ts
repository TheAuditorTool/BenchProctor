// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const rankCoupons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const quote = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(quote))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", quote);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  res.send("<div>" + data + "</div>");
}

export default rankCoupons;

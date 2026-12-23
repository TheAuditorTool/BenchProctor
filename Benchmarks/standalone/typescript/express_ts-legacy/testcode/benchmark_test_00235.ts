// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const listReturns = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const sheet = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", sheet);
  const data = Buffer.from(userInput, "base64").toString();
  const processed = isoDompurify.sanitize(String(data));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

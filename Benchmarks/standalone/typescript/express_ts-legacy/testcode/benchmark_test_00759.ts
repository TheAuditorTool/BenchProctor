// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const finalizeCarriers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const sheet = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", sheet);
  const data = Buffer.from(userInput, "base64").toString();
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

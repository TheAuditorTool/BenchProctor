// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const listTours = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const paragraph = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", paragraph);
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

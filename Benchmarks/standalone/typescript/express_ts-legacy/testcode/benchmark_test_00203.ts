// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const planCollections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const element = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(element))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", element);
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

export default planCollections;

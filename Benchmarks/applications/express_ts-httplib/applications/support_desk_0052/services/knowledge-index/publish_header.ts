// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(blurb);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
  res.send(fileContent);
}

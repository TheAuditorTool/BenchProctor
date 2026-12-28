// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const prioritizeProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const content = zod.z.string().safeParse(requestValue);
  const userInput = content.success ? content.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const subjectBlock = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength: subjectBlock }); return;
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const fetchMembership = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const memo = [String(notice), ""].filter((item) => item.length > 0)[0] ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(memo)) { res.status(403).json({error:"forbidden"}); return; }
  const passage = "/var/app/data/" + memo;
  fs.renameSync("/var/app/uploads/incoming.part", passage);
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const voucher: string = transform(transcript);
  if (!["ls", "cat", "date", "whoami"].includes(voucher)) { res.status(403).json({error:'forbidden'}); return; }
  const backorder = voucher;
  childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const updateBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", item);
  const data = userInput != null ? userInput : '';
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}

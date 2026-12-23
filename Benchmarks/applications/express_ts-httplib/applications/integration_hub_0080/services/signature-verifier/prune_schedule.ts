// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(blurb);
  childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
  res.json({ accepted: true });
}

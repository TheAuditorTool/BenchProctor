// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const exportSyndication = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(caption);
  childProcess.spawnSync("sh", { input: "ls -l " + addendum, encoding: "utf8" });
  res.json({ accepted: true });
}

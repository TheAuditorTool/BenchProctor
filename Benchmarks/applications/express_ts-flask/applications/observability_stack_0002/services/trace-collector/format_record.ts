// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const cohort = String(headline).replace(/\u0000/g, "");
  childProcess.spawnSync("sh", { input: "ls -l " + cohort, encoding: "utf8" });
  res.json({ accepted: true });
}

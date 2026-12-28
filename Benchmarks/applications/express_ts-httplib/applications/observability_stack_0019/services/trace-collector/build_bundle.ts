// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const buildBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const cohort = String(heading).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(cohort)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

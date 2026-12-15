// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const publishSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = nodeUtil.format("%s", excerpt);
  childProcess.execFile("ls", ["-l", "--", String(bulletin)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

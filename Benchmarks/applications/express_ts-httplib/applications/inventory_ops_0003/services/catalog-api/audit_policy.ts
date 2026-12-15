// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const auditPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const restock: string = lines.join("\n");
  childProcess.execFile("ls", ["-l", "--", String(restock)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

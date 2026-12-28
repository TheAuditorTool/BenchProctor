// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const compactRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const rendition: string = lines.join("\n");
  childProcess.exec("echo " + rendition, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

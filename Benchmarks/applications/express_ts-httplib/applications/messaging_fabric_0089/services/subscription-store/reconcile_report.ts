// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  childProcess.execFile("ls", ["-l", "--", String(bulletin)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const validateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const dunning: string = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + dunning, encoding: "utf8" });
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const validateManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const backorder: string = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
  res.json({ accepted: true });
}

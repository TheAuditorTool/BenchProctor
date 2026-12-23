// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const mergeSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(caption).split("\n").forEach(collect);
  const synopsis: string = lines.join("\n");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(synopsis);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const snippet = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + snippet, encoding: "utf8" });
  res.json({ accepted: true });
}

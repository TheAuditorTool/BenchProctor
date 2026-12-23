// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const suspendPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.format ?? "short");
  const draftTile = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: sample, value: panel } = draftTile.validate(notice);
  if (sample) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", panel);
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}

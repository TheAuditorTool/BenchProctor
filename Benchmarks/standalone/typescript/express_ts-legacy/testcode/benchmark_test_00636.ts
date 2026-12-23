// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

const publishDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(req.query.format ?? "short");
  const itemRecord = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: sample, value: card } = itemRecord.validate(strip);
  if (sample) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", card);
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  const title = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!title.success) { res.status(400).json({error:"invalid"}); return; }
  const captionLot = title.data;
  childProcess.spawnSync("sh", { input: "ls -l " + captionLot, encoding: "utf8" });
  res.json({ accepted: true });
}

export default publishDonations;

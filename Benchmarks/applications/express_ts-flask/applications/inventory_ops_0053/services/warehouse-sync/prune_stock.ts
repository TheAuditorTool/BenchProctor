// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const pruneStock = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const backorder: string = lines.join("\n");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + backorder);
  res.json({ accepted: true });
}

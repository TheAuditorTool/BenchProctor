// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["x-forwarded-for"] as string) || "";
  const pending: string[] = String(subject).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const rendition: string = collected.join(',');
  const fileContent = fs.readFileSync("/var/app/data/" + rendition, "utf8");
  res.send(fileContent);
}

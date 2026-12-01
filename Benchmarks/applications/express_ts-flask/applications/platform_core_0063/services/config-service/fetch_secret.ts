// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const fetchSecret = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(subtitle);
  const persona: string = readInput();
  const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
  res.send(fileContent);
}

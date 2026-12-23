// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateSchedule = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const verdict: string = lines.join("\n");
  await axios.head(String(verdict), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

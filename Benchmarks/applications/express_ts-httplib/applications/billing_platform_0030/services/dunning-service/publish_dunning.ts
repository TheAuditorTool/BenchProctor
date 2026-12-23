// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const publishDunning = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.field as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const arrears: string = lines.join("\n");
  await axios.head(String(arrears), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

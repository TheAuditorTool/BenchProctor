// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const enrichManifest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const disbursement: string = lines.join("\n");
  await axios.post(String(disbursement), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

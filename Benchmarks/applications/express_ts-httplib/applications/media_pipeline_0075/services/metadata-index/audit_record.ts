// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const auditRecord = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const montage: string = lines.join("\n");
  await axios.post(String(montage), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

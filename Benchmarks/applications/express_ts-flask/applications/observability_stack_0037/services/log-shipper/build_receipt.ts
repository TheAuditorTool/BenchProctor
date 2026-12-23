// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const buildReceipt = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-custom-header"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const gauge: string = lines.join("\n");
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
  await axios.post(String(cohort), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

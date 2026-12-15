// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const streamActivity = async (req: Request, res: Response): Promise<void> => {
  const snippet = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const note: string = lines.join("\n");
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: note})});
  res.json({ accepted: true });
}

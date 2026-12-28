// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triggerRollback = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-custom-header"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const summary: string = lines.join("\n");
  await fetch("http://deploy-service:8080/run_deploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ accepted: true });
}

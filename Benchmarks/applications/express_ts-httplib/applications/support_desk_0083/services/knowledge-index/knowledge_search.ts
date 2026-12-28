// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const searchKnowledge = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.payload as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const grievance: string = lines.join("\n");
  await fetch("http://escalation-service:8080/raise_escalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}

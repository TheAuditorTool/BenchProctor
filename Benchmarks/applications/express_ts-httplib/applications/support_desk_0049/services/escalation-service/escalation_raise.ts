// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const raiseEscalation = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-custom-header"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const inquiry: string = lines.join("\n");
  await fetch("http://macro-service:8080/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}

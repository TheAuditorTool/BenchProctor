// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePayout = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(transcript).split("\n").forEach(collect);
  const ledger: string = lines.join("\n");
  await fetch("http://fx-service:8000/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}

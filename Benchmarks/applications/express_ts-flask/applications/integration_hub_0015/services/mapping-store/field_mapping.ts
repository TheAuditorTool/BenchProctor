// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mapField = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-forwarded-for"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const handshake: string = lines.join("\n");
  await fetch("http://connector-api:8000/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}

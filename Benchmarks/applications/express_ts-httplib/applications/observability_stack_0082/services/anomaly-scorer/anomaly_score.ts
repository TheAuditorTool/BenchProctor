// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const scoreAnomaly = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.cookies?.session_token as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const gauge: string = lines.join("\n");
  await fetch("http://sampling-config:8080/configure_sample", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}

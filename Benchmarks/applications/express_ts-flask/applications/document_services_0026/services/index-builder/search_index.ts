// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const indexDocument = async (req: Request, res: Response): Promise<void> => {
  const preface = process.env.DOCUMENTS_INPUT_0026 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const addendum: string = lines.join("\n");
  await fetch("http://convert-service:8000/run_conversion", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}

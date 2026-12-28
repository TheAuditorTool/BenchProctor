// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const promoteCanary = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["x-custom-header"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const memo: string = lines.join("\n");
  await fetch("http://approval-gate:8080/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: memo})});
  res.json({ accepted: true });
}

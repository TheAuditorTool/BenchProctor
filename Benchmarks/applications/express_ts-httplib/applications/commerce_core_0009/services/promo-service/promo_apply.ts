// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyPromo = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.query.id as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const backorder: string = lines.join("\n");
  await fetch("http://returns-service:8080/request_return", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}

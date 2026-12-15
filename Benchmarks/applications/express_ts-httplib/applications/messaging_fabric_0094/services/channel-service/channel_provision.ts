// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionChannel = async (req: Request, res: Response): Promise<void> => {
  const remark = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  await fetch("http://delivery-service:8080/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}

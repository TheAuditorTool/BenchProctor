// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishMessage = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["user-agent"] as string) || "";
  const text: string = String(remark);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const bulletin: string = collected.join('');
  await fetch("http://subscription-store:8080/manage_subscription", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionChannel = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["user-agent"] as string) || "";
  const text: string = String(headline);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const bulletin: string = collected.join('');
  await fetch("http://delivery-service:8080/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}

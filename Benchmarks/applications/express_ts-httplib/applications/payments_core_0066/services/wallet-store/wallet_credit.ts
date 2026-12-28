// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-custom-header"] as string) || "";
  const text: string = String(headline);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const disbursement: string = collected.join('');
  await fetch("http://fx-service:8080/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}

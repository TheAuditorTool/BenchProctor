// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const capturePayment = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body as string) || "";
  const text: string = String(paragraph);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const arrears: string = collected.join('');
  await fetch("http://ledger-sync:8000/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}

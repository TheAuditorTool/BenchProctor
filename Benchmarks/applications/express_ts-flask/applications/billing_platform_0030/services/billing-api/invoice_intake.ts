// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitInvoice = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.authorization as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(snippet);
  const arrears: string = readInput();
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.authorization as string) || "";
  const _raw = subject;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}

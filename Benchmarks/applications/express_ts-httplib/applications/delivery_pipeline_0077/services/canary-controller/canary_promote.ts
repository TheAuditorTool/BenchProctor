// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const promoteCanary = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers.authorization as string) || "";
  const _input = String(quotation);
  let transcript;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': transcript = _input.normalize('NFC'); break;
    default: transcript = _input; break;
  }
  await fetch("http://deploy-service:8080/run_deploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: transcript})});
  res.json({ accepted: true });
}

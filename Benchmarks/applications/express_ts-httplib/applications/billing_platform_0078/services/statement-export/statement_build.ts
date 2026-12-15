// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildStatement = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["user-agent"] as string) || "";
  const _input = String(passage);
  let arrears;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': arrears = _input.normalize('NFC'); break;
    default: arrears = _input; break;
  }
  await fetch("http://ledger-sync:8080/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}

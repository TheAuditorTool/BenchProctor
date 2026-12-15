// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const lookupSku = async (req: Request, res: Response): Promise<void> => {
  const notice = (await shared.mq.receive("app-events"));
  const _input = String(notice);
  let restock;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': restock = _input.normalize('NFC'); break;
    default: restock = _input; break;
  }
  await fetch("http://stock-ledger:8000/adjust_stock", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}

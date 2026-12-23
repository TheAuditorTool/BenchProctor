// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const triageAlert = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body as string) || "";
  const verdict = nodeUtil.format("%s", memo);
  await fetch("http://watchlist-sync:8000/sync_watchlist", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triageAlert = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.accept as string) || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const verdict: string = parts.join(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://watchlist-sync:8080/sync_watchlist", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}

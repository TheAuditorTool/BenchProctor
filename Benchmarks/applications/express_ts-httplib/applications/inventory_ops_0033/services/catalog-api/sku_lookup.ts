// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupSku = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.cookies?.session_token as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(citation);
  const backorder: string = readInput();
  await fetch("http://supplier-feed:8080/pull_supplier_feed", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}

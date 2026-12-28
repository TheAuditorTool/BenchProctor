// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestReturn = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.item?.value as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const backorder: string = lines.join("\n");
  await fetch("http://promo-service:8080/apply_promo", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}

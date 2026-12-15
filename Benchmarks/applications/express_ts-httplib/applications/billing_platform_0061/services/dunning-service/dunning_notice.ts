// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sendDunningNotice = async (req: Request, res: Response): Promise<void> => {
  const footnote = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(footnote).split("\n").forEach(collect);
  const remittance: string = lines.join("\n");
  await fetch("http://ledger-sync:8080/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}

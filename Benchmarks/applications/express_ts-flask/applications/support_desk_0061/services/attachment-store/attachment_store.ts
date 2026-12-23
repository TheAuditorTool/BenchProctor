// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const storeAttachment = async (req: Request, res: Response): Promise<void> => {
  const preface = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const inquiry: string = lines.join("\n");
  await fetch("http://knowledge-index:8000/search_knowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}

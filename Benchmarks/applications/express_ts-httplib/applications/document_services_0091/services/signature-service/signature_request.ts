// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestSignature = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body?.item?.value as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const addendum: string = lines.join("\n");
  await fetch("http://ocr-service:8080/extract_text", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}

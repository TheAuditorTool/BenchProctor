// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pushSyndication = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.origin as string) || "";
  const chunks: string[] = [];
  chunks.push(String(preface));
  const byline = chunks.join("");
  await fetch("http://editorial-workflow:8080/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}

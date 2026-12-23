// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishArtifact = async (req: Request, res: Response): Promise<void> => {
  const passage = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const text: string = String(passage);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const phrase: string = collected.join('');
  await fetch("http://environment-registry:8080/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: phrase})});
  res.json({ accepted: true });
}

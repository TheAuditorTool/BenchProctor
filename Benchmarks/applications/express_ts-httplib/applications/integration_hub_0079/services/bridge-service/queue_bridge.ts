// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const bridgeQueue = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.query.id as string) || "";
  const text: string = String(preface);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const handshake: string = collected.join('');
  await fetch("http://signature-verifier:8080/verify_signature", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}

// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const resolveBundle = async (req: Request, res: Response): Promise<void> => {
  const subject = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const text: string = String(subject);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const ledger: string = collected.join('');
  net.connect(80, new URL(String(ledger)).hostname);
  res.json({ accepted: true });
}

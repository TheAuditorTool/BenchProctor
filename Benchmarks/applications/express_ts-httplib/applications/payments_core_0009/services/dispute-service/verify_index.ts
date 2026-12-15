// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

export const verifyIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(headline);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const ledger: string = collected.join('');
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(ledger)).hostname, () => probe.close());
  res.json({ accepted: true });
}

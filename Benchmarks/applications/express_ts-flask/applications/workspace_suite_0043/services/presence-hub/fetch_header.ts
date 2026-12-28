// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

export const fetchHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(note);
  let footnote;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': footnote = _input.normalize('NFC'); break;
    default: footnote = _input; break;
  }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(footnote)).hostname, () => probe.close());
  res.json({ accepted: true });
}

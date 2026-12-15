// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

export const resolveRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(heading);
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(parcel)).hostname, () => probe.close());
  res.json({ accepted: true });
}

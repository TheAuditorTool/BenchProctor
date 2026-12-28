// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as nodeUtil from "util";
import * as zod from "zod";

export const compactAsset = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = nodeUtil.format("%s", phrase);
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(rendition)).hostname, () => probe.close());
  res.json({ accepted: true });
}

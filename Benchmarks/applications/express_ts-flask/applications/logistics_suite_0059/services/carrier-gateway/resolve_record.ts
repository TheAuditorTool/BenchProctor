// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

export const resolveRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const consignment = options.value;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(consignment)).hostname, () => probe.close());
  res.json({ accepted: true });
}

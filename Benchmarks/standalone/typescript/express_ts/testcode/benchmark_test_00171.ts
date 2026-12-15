// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

export const resumeUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(userInput)).hostname, () => probe.close());
  res.json({ accepted: true });
}

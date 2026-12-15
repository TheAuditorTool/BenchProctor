// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import Ajv from "ajv";

export const reconcileBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const headline = passage != null ? passage : '';
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(headline)).hostname, () => probe.close());
  res.json({ accepted: true });
}

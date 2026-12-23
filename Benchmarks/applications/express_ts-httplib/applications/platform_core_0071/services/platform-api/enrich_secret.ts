// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import Ajv from "ajv";

export const enrichSecret = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
  const persona = options.value;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(persona)).hostname, () => probe.close());
  res.json({ accepted: true });
}

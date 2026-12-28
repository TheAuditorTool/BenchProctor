// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import Ajv from "ajv";

@Controller("taxonomy-service")
export class PublishSyndication {
  @RequestMapping({ path: "publishSyndication", method: RequestMethod.POST })
  async publishSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const fields = new Map([["value", String(transcript)]]);
    const byline = fields.get("value") ?? "";
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(byline)).hostname, () => probe.close());
    return { created: true };
  }
}

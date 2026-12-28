// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import Ajv from "ajv";

@Controller()
export class MergeRecord {
  @RequestMapping({ path: "template-service/mergeRecord", method: RequestMethod.POST })
  async mergeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const fields = new Map([["value", String(headline)]]);
    const bulletin = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerpt = destinations.get(String(bulletin));
    if (excerpt === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(excerpt)).hostname);
    return { created: true };
  }
}

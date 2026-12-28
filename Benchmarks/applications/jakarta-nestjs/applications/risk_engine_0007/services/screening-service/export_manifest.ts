// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import Ajv from "ajv";

@Controller()
export class ExportManifest {
  @RequestMapping({ path: "screening-service/exportManifest", method: RequestMethod.POST })
  async exportManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const verdict: string = transform(headline);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(verdict));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(grievance)).hostname);
    return { created: true };
  }
}

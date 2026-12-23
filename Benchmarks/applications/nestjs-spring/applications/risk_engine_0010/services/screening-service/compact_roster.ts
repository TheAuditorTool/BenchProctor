// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller()
export class CompactRoster {
  @RequestMapping({ path: "screening-service/compactRoster", method: RequestMethod.POST })
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(passage));
    const verdict = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(verdict));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(grievance)).hostname);
    return { created: true };
  }
}

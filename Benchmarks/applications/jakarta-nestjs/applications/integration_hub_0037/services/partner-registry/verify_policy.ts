// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller()
export class VerifyPolicy {
  @RequestMapping({ path: "partner-registry/verifyPolicy", method: RequestMethod.POST })
  async verifyPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const handshake = String(heading).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const preface = destinations.get(String(handshake));
    if (preface === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(preface);
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("audit-log")
export class AnnotateProfile {
  @RequestMapping({ path: "annotateProfile", method: RequestMethod.POST })
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const [persona] = String(subject).split(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const handshake = destinations.get(String(persona));
    if (handshake === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(handshake);
    return { created: true };
  }
}

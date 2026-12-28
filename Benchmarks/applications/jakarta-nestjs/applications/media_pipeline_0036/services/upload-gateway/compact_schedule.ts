// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller()
export class CompactSchedule {
  @RequestMapping({ path: "upload-gateway/compactSchedule", method: RequestMethod.POST })
  async compactSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const payload = { raw: paragraph, get value() { return String(this.raw).normalize("NFC"); } };
    const montage = payload.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const rendition = destinations.get(String(montage));
    if (rendition === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(rendition);
    return { created: true };
  }
}

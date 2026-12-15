// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ArchiveSnapshot {
  @RequestMapping({ path: "session-store/archiveSnapshot", method: RequestMethod.POST })
  async archiveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    let persona;
    try { persona = JSON.parse(subtitle).value || subtitle; }
    catch (e) { persona = subtitle; }
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = persona;
    fs.copyFileSync("/var/app/data/" + excerpt, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

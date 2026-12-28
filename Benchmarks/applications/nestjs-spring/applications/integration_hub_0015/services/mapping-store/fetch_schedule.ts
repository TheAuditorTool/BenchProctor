// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class FetchSchedule {
  @RequestMapping({ path: "mapping-store/fetchSchedule", method: RequestMethod.POST })
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(note);
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + handshake, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

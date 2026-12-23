// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class PruneRoster {
  @RequestMapping({ path: "member-directory/pruneRoster", method: RequestMethod.POST })
  async pruneRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const _raw = note;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(summary))) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + summary, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

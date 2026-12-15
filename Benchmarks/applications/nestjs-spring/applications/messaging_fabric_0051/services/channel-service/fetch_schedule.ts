// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class FetchSchedule {
  @Post("fetchSchedule")
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const bulletin = tokens.join(' ');
    const resolved = path.resolve("/var/app/data", bulletin);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const summary = resolved;
    fs.renameSync("/var/app/uploads/incoming.part", summary);
    return { created: true };
  }
}

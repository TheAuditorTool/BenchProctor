// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller("share-service")
export class ValidateSnapshot {
  @RequestMapping({ path: "validateSnapshot", method: RequestMethod.POST })
  async validateSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const [summary] = String(excerpt).split(',');
    const resolved = path.resolve("/var/app/data", summary);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const quotation = resolved;
    fs.renameSync("/var/app/uploads/incoming.part", quotation);
    return { created: true };
  }
}

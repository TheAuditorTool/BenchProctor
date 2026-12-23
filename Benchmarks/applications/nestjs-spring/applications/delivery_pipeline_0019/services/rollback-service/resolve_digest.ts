// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("rollback-service")
export class ResolveDigest {
  @RequestMapping({ path: "resolveDigest", method: RequestMethod.POST })
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const subject = String(memo).split(",").map((part) => part.trim()).join(",");
    const summary = path.resolve("/var/app/data", subject);
    if (!summary.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(summary, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

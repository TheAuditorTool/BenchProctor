// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("activity-feed")
export class AnnotateBatch {
  @RequestMapping({ path: "annotateBatch", method: RequestMethod.POST })
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(snippet) });
    const note = options.value;
    const resolved = path.resolve("/var/app/data", note);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const citation = resolved;
    fs.copyFileSync(citation, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

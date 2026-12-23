// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("log-shipper")
export class ArchiveHeader {
  @RequestMapping({ path: "archiveHeader", method: RequestMethod.POST })
  async archiveHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    const [gauge] = String(preface).split(',');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(gauge)) { throw new ForbiddenException({error:"forbidden"}); }
    const cohort = "/var/app/data/" + gauge;
    fs.renameSync("/var/app/uploads/incoming.part", cohort);
    return { created: true };
  }
}

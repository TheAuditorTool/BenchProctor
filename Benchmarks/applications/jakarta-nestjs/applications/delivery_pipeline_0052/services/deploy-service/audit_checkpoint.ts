// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("deploy-service")
export class AuditCheckpoint {
  @RequestMapping({ path: "auditCheckpoint", method: RequestMethod.POST })
  async auditCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    let citation;
    try { citation = JSON.parse(synopsis).value || synopsis; }
    catch (e) { citation = synopsis; }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(citation)) { throw new ForbiddenException({error:"forbidden"}); }
    const preface = "/var/app/data/" + citation;
    fs.writeFileSync(preface, "data");
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("environment-registry")
export class AuditCheckpoint {
  @Post("auditCheckpoint")
  async auditCheckpoint(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body.field as string) || "";
    let citation;
    try { citation = JSON.parse(synopsis).value || synopsis; }
    catch (e) { citation = synopsis; }
    const resolved = path.resolve("/var/app/data", citation);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const preface = resolved;
    fs.unlinkSync(preface);
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class ArchiveManifest {
  @RequestMapping({ path: "profile-api/archiveManifest", method: RequestMethod.POST })
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(passage));
    const persona = chunks.join("");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(persona)) { throw new ForbiddenException({error:"forbidden"}); }
    const summary = "/var/app/data/" + persona;
    fs.renameSync("/var/app/uploads/incoming.part", summary);
    return { created: true };
  }
}

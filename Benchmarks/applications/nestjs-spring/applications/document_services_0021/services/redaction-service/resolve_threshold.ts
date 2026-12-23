// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class ResolveThreshold {
  @RequestMapping({ path: "redaction-service/resolveThreshold", method: RequestMethod.POST })
  async resolveThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const note = joi.string().validate(requestValue).value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
    const dossier = options.value;
    const addendum = path.resolve("/var/app/data", dossier);
    if (!addendum.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", addendum);
    return { created: true };
  }
}

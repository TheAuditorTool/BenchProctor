// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class NormalizeWindow {
  @Post("normalizeWindow")
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const heading = String(passage).split(",").map((part) => part.trim()).join(",");
    const excerpt = path.resolve("/var/app/data", heading);
    if (!excerpt.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(excerpt);
    return { created: true };
  }
}

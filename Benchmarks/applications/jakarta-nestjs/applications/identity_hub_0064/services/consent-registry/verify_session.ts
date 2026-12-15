// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("consent-registry")
export class VerifySession {
  @Post("verifySession")
  async verifySession(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.accept as string) || "";
    const transform = (v: string): string => v.trim();
    const persona: string = transform(passage);
    const resolved = path.resolve("/var/app/data", persona);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const excerpt = resolved;
    fs.unlinkSync(excerpt);
    return { created: true };
  }
}

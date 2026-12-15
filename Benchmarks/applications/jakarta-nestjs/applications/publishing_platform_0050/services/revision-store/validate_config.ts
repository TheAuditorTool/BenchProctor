// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "revision-store", scope: Scope.DEFAULT })
export class ValidateConfig {
  @Post("validateConfig")
  async validateConfig(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.query.id as string) || "";
    const chunks: string[] = [];
    chunks.push(String(synopsis));
    const byline = chunks.join("");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(byline)) { throw new ForbiddenException({error:"forbidden"}); }
    const addendum = "/var/app/data/" + byline;
    fs.renameSync("/var/app/uploads/incoming.part", addendum);
    return { created: true };
  }
}

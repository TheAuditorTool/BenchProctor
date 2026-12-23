// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class FetchApproval {
  @Post("fetchApproval")
  async fetchApproval(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(passage)) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = "/var/app/data/" + passage;
    fs.writeFileSync(caption, "data");
    return { created: true };
  }
}

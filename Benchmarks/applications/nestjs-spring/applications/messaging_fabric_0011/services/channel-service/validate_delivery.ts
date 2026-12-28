// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class ValidateDelivery {
  @Post("validateDelivery")
  async validateDelivery(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.accept as string) || "";
    const chunks: string[] = [];
    chunks.push(String(headline));
    const bulletin = chunks.join("");
    const excerpt = path.resolve("/var/app/data", bulletin);
    if (!excerpt.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(excerpt, "data");
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("template-store")
export class CompactThreshold {
  @Post("compactThreshold")
  async compactThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const memo: string = transform(tagline);
    if (!/^(asc|desc|name|created)$/.test(String(memo))) { throw new BadRequestException({error:"invalid"}); }
    const note = memo;
    fs.writeFileSync("/var/uploads/" + note, "data");
    return { created: true };
  }
}

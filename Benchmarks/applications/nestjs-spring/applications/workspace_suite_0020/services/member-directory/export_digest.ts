// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("member-directory")
export class ExportDigest {
  @Post("exportDigest")
  async exportDigest(@Req() req: Request): Promise<unknown> {
    const heading = process.env.WORKSPACE_INPUT_0020 || "";
    const excerpt = heading != null ? heading : '';
    if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { throw new BadRequestException({error:"invalid"}); }
    const snippet = excerpt;
    fs.unlinkSync("/var/app/data/" + snippet);
    return { created: true };
  }
}

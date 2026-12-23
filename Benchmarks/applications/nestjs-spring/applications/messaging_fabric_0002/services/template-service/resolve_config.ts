// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ResolveConfig {
  @Post()
  async resolveConfig(@Req() req: Request): Promise<unknown> {
    const phrase = (req.cookies?.session_token as string) || "";
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const bulletin: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + bulletin);
    return { created: true };
  }
}

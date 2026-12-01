// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("bounce-handler")
export class ValidateWindow {
  @Post("validateWindow")
  async validateWindow(@Req() req: Request): Promise<unknown> {
    const footnote = (req.cookies?.session_token as string) || "";
    const _raw = footnote;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    const paragraph = bulletin;
    childProcess.execSync("echo " + paragraph);
    return { created: true };
  }
}

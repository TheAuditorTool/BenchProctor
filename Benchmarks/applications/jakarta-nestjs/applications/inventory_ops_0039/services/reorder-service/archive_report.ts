// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("reorder-service")
export class ArchiveReport {
  @Post("archiveReport")
  async archiveReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const [backorder] = String(snippet).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

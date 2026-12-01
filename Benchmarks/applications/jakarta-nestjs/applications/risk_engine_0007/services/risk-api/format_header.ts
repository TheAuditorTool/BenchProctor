// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("risk-api")
export class FormatHeader {
  @Post("formatHeader")
  async formatHeader(@Req() req: Request): Promise<unknown> {
    const headline = (req.body.field as string) || "";
    const transform = (v: string): string => v.trim();
    const verdict: string = transform(headline);
    if (!/^(asc|desc|name|created)$/.test(String(verdict))) { throw new BadRequestException({error:"invalid"}); }
    const grievance = verdict;
    childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

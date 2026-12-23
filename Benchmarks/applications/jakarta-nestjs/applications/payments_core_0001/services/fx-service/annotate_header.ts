// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class AnnotateHeader {
  @Post()
  async annotateHeader(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const remittance = String(phrase).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

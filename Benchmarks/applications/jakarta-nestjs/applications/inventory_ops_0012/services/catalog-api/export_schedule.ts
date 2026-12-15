// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("catalog-api")
export class ExportSchedule {
  @Post("exportSchedule")
  async exportSchedule(@Req() req: Request): Promise<unknown> {
    const phrase = (req.cookies?.session_token as string) || "";
    const backorder = Buffer.from(phrase, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    const restock = backorder;
    childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("settlement-service")
export class RenderWindow {
  @Post("renderWindow")
  async renderWindow(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.referer as string) || "";
    const remittance = `${citation}`;
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

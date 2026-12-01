// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("retry-service")
export class ValidatePartner {
  @Post("validatePartner")
  async validatePartner(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.cookies?.session_token as string) || "";
    const handshake = String(subtitle).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const notice = handshake;
    childProcess.exec("echo " + notice, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

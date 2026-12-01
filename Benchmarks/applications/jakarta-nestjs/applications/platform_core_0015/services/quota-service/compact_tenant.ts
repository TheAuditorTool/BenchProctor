// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("quota-service")
export class CompactTenant {
  @Post("compactTenant")
  async compactTenant(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.authorization as string) || "";
    const handshake = nodeUtil.format("%s", note);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const persona = handshake;
    return "<div>" + persona + "</div>";
  }
}

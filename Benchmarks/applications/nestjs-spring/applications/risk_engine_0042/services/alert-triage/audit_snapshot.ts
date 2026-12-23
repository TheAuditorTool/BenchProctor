// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class AuditSnapshot {
  @Post()
  async auditSnapshot(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.accept as string) || "";
    const verdict = String(notice).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(verdict)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + verdict + "</div>";
  }
}

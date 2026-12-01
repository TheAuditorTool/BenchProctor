// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("bridge-service")
export class AuditHeader {
  @Post("auditHeader")
  async auditHeader(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(passage);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const caption = handshake;
    return "<div>" + caption + "</div>";
  }
}

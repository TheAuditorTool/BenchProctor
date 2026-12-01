// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("registry-service")
export class ValidateBatch {
  @Post("validateBatch/:id")
  async validateBatch(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    const handshake = note != null ? note : '';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const persona = handshake;
    return new StreamableFile(Buffer.from("<section>" + persona + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

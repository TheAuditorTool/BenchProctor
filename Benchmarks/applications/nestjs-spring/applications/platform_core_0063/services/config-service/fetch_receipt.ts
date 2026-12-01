// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("config-service")
export class FetchReceipt {
  @Post("fetchReceipt")
  async fetchReceipt(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    const persona = subtitle != null ? subtitle : '';
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    return new StreamableFile(Buffer.from("<section>" + handshake + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

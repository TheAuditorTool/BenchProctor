// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("digest-service")
export class ReconcileLedger {
  @Post("reconcileLedger")
  async reconcileLedger(@Req() req: Request): Promise<unknown> {
    const caption = (req.body as string) || "";
    const bulletin = caption != null ? caption : '';
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    const note = bulletin;
    return new StreamableFile(Buffer.from("<section>" + note + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

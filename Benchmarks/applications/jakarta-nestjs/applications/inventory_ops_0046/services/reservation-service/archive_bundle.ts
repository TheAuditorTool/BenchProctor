// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ArchiveBundle {
  @Post()
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body?.payload as string) || "";
    if (!/^(asc|desc|name|created)$/.test(String(snippet))) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + snippet + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

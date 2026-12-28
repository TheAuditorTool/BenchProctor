// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class EnrichIndex {
  @RequestMapping({ path: "watermark-service/enrichIndex", method: RequestMethod.POST })
  async enrichIndex(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    const tokens = String(memo).split(',').filter((t) => t.length > 0);
    const rendition = tokens.join(' ');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + rendition + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

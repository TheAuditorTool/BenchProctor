// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("metadata-index")
export class RenderRoster {
  @Post("renderRoster/:id")
  async renderRoster(@Req() req: Request): Promise<unknown> {
    const citation = (req.params.id as string) || "";
    const montage = citation != null ? citation : '';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    return new StreamableFile(Buffer.from("<section>" + rendition + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RenderBatch {
  @RequestMapping({ path: "stream-packager/renderBatch", method: RequestMethod.POST })
  async renderBatch(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["user-agent"] as string) || "";
    const montage = String(note).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    return new StreamableFile(Buffer.from("<section>" + rendition + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

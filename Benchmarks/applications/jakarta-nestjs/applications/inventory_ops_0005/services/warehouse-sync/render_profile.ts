// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class RenderProfile {
  @RequestMapping({ path: "warehouse-sync/renderProfile", method: RequestMethod.POST })
  async renderProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const restock = Buffer.from(remark, "hex").toString();
    return new StreamableFile(Buffer.from("<section>" + restock + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class CutRelease {
  @Post()
  async cutRelease(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    return new StreamableFile(Buffer.from("<section>" + subject + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

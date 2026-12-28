// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class VerifyWindow {
  @Post()
  async verifyWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const note = joi.string().validate(requestValue).value;
    const _raw = note;
    const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
    return new StreamableFile(Buffer.from("<section>" + footnote + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

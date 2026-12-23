// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class NormalizeReceipt {
  @Post()
  async normalizeReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const transcript = `${heading}`;
    return new StreamableFile(Buffer.from("<section>" + transcript + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

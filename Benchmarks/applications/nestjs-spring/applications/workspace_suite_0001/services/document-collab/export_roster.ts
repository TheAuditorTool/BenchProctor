// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class ExportRoster {
  @Post()
  async exportRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const heading = String(passage).replace(/\u0000/g, "");
    return new StreamableFile(Buffer.from("<section>" + heading + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

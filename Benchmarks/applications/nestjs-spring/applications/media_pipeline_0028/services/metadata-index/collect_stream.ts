// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class CollectStream {
  @Post()
  async collectStream(@Req() req: Request): Promise<unknown> {
    const citation = process.env.MEDIA_INPUT_0028 || "";
    const rendition = citation != null ? citation : '';
    fs.unlinkSync("/var/app/data/" + rendition);
    return { created: true };
  }
}

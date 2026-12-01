// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller("thumbnail-service")
export class PublishHeader {
  @Post("publishHeader")
  async publishHeader(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.authorization as string) || "";
    const montage = nodeUtil.format("%s", caption);
    const rendition = "/var/app/data/" + path.basename(montage);
    fs.unlinkSync(rendition);
    return { created: true };
  }
}

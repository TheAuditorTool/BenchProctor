// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("upload-gateway")
export class FetchDigest {
  @Post("fetchDigest")
  async fetchDigest(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.authorization as string) || "";
    const montage = Buffer.from(caption, "base64").toString();
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: montage });
    return page;
  }
}

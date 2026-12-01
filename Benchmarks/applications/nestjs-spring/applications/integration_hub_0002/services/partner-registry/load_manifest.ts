// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("partner-registry")
export class LoadManifest {
  @Post("loadManifest")
  async loadManifest(@Req() req: Request): Promise<unknown> {
    const phrase = (req.cookies?.session_token as string) || "";
    const _raw = phrase;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: handshake });
    return page;
  }
}

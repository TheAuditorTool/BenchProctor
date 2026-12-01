// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("bridge-service")
export class CompactManifest {
  @Post("compactManifest")
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.referer as string) || "";
    const handshake = String(preface).split(/[ \t]+/).join(" ");
    const _clean = isoDompurify.sanitize(handshake);
    const paragraph = _clean;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: paragraph });
    return page;
  }
}

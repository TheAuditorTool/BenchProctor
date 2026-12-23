// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class FormatThreshold {
  @Post("formatThreshold")
  async formatThreshold(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const _raw = synopsis;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
    return page;
  }
}

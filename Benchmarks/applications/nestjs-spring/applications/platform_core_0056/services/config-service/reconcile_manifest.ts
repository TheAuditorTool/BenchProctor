// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("config-service")
export class ReconcileManifest {
  @Post("reconcileManifest")
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-custom-header"] as string) || "";
    const tokens = String(transcript).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}

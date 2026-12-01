// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("upload-gateway")
export class CollectLedger {
  @Post("collectLedger/:id")
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const citation = (req.params.id as string) || "";
    const montage = String(citation).replace(/\u0000/g, "");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
    return page;
  }
}

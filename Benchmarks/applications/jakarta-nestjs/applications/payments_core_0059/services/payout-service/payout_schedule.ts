// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("payout-service")
export class SchedulePayout {
  @Post("schedulePayout")
  async schedulePayout(@Req() req: Request): Promise<unknown> {
    const disbursement = req.body.payments_payload || "";
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: disbursement });
    return page;
  }
}

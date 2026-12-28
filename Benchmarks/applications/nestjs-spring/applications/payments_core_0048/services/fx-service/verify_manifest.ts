// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller("fx-service")
export class VerifyManifest {
  @Post("verifyManifest")
  async verifyManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const disbursement = nodeUtil.format("%s", tagline);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: disbursement });
    return page;
  }
}

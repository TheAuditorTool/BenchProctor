// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("mapping-store")
export class NormalizeReceipt {
  @Post("normalizeReceipt")
  async normalizeReceipt(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(phrase);
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const blurb = handshake;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: blurb });
    return page;
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("dispute-service")
export class VerifyIndex {
  @Post("verifyIndex")
  async verifyIndex(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const ledger: string = normalize(headline);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(ledger)) });
    return page;
  }
}

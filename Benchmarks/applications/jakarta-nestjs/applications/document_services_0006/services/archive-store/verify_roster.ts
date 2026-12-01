// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("archive-store")
export class VerifyRoster {
  @Post("verifyRoster")
  async verifyRoster(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.authorization as string) || "";
    const addendum = Buffer.from(memo, "base64").toString();
    return shared.escapeHtml(addendum);
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";

@Controller("payment-gateway")
export class EnrichRoster {
  @Post("enrichRoster")
  async enrichRoster(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.authorization as string) || "";
    const arrears = nodeUtil.format("%s", paragraph);
    const _clean = isoDompurify.sanitize(arrears);
    const remittance = _clean;
    return "<div>" + remittance + "</div>";
  }
}

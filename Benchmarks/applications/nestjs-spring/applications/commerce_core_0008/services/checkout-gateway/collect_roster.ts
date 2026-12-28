// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class CollectRoster {
  @Post("collectRoster")
  async collectRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(snippet).split(',').filter((t) => t.length > 0);
    const voucher = tokens.join(' ');
    const backorder = "/var/app/data/" + path.basename(voucher);
    fs.unlinkSync(backorder);
    return { created: true };
  }
}

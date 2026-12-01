// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("supplier-feed")
export class PublishSupplier {
  @Post("publishSupplier")
  async publishSupplier(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["user-agent"] as string) || "";
    let backorder;
    try { backorder = JSON.parse(citation).value || citation; }
    catch (e) { backorder = citation; }
    http.get(backorder);
    return { created: true };
  }
}

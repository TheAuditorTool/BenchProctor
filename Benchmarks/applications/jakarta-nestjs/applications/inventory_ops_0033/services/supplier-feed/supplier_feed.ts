// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("supplier-feed")
export class PullSupplierFeed {
  @Post("pullSupplierFeed")
  async pullSupplierFeed(@Req() req: Request): Promise<unknown> {
    const preface = req.body.inventory_payload || "";
    const _clean = isoDompurify.sanitize(preface);
    const restock = _clean;
    return "<div>" + restock + "</div>";
  }
}

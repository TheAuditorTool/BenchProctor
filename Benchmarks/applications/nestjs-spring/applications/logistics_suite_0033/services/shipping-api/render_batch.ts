// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class RenderBatch {
  @Post("renderBatch")
  async renderBatch(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body.multipart_field as string) || "";
    const fields = new Map([["value", String(excerpt)]]);
    const consignment = fields.get("value") ?? "";
    http.get(consignment);
    return { created: true };
  }
}

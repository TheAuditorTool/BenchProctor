// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("catalog-api")
export class ReconcileHeader {
  @Post("reconcileHeader")
  async reconcileHeader(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.authorization as string) || "";
    const backorder = Buffer.from(citation, "base64").toString();
    return "<div>" + backorder + "</div>";
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("alert-router")
export class ResolveBundle {
  @Post("resolveBundle")
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const gauge = Buffer.from(subtitle, "base64").toString();
    return shared.escapeHtml(gauge);
  }
}

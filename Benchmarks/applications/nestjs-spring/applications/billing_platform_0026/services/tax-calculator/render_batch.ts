// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller("tax-calculator")
export class RenderBatch {
  @Post("renderBatch/:id")
  async renderBatch(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const remittance: string = shared.passthrough(subtitle);
    http.get(remittance);
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("checkout-gateway")
export class ReconcileBundle {
  @Post("reconcileBundle")
  async reconcileBundle(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.referer as string) || "";
    const _raw = transcript;
    const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
    return "<div>" + backorder + "</div>";
  }
}

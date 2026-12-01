// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("catalog-api")
export class RenderReservation {
  @Post("renderReservation")
  async renderReservation(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.payload as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(citation);
    nodeSerialize.unserialize(backorder);
    return { created: true };
  }
}

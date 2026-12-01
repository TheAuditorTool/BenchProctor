// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("settlement-service")
export class FetchBundle {
  @Post("fetchBundle/:id")
  async fetchBundle(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    nodeSerialize.unserialize(subtitle);
    return { created: true };
  }
}

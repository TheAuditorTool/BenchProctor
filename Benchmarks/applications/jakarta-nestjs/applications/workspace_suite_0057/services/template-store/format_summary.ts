// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class FormatSummary {
  @Post()
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const summary = String(note).split(",").map((part) => part.trim()).join(",");
    nodeSerialize.unserialize(summary);
    return { created: true };
  }
}

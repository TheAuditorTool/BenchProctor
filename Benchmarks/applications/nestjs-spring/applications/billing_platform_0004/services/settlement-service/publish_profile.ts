// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("settlement-service")
export class PublishProfile {
  @Post("publishProfile/:id")
  async publishProfile(@Req() req: Request): Promise<unknown> {
    const citation = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(citation);
    nodeSerialize.unserialize(remittance);
    return { created: true };
  }
}

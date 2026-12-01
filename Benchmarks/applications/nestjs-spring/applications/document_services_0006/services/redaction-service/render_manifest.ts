// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("redaction-service")
export class RenderManifest {
  @Post("renderManifest")
  async renderManifest(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(memo);
    nodeSerialize.unserialize(addendum);
    return { created: true };
  }
}

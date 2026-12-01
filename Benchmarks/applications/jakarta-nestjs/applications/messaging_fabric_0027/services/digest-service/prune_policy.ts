// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("digest-service")
export class PrunePolicy {
  @Post("prunePolicy")
  async prunePolicy(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-forwarded-for"] as string) || "";
    const bulletin = memo != null ? memo : '';
    JSON.parse(bulletin);
    return { created: true };
  }
}

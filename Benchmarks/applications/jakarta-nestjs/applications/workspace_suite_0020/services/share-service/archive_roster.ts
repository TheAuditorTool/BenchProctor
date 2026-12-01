// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("share-service")
export class ArchiveRoster {
  @Post("archiveRoster")
  async archiveRoster(@Req() req: Request): Promise<unknown> {
    const heading = process.env.WORKSPACE_INPUT_0020 || "";
    const payload = { get value() { return heading; } };
    const excerpt = payload.value;
    JSON.parse(excerpt);
    return { created: true };
  }
}

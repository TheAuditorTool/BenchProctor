// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("reservation-service")
export class ArchiveManifest {
  @Post("archiveManifest")
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.field as string) || "";
    JSON.parse(transcript);
    return { created: true };
  }
}

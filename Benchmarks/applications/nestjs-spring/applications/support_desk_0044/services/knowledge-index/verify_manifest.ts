// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("knowledge-index")
export class VerifyManifest {
  @Post("verifyManifest")
  async verifyManifest(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.payload as string) || "";
    const grievance = await Promise.resolve(citation);
    http.get(grievance);
    return { created: true };
  }
}

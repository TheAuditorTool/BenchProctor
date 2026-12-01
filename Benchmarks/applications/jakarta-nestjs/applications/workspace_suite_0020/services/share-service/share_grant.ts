// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("share-service")
export class GrantShare {
  @Post("grantShare")
  async grantShare(@Req() req: Request): Promise<unknown> {
    const citation = req.body.workspace_payload || "";
    http.get(citation);
    return { created: true };
  }
}

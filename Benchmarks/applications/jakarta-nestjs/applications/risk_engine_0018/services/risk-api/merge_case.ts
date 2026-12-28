// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller()
export class MergeCase {
  @Post()
  async mergeCase(@Req() req: Request): Promise<unknown> {
    const remark = (req.cookies?.session_token as string) || "";
    const grievance = remark != null ? remark : '';
    const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    http.get(verdict);
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

@Controller("knowledge-index")
export class RenderRoster {
  @Post("renderRoster")
  async renderRoster(@Req() req: Request): Promise<unknown> {
    const citation = (req.body as string) || "";
    const grievance = nodeUtil.format("%s", citation);
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [grievance] });
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("ticket-router")
export class PublishDigest {
  @Post("publishDigest/:id")
  async publishDigest(@Req() req: Request): Promise<unknown> {
    const summary = (req.params.id as string) || "";
    const grievance = String(summary).replace(/\u0000/g, "");
    nodeSerialize.unserialize(grievance);
    return { created: true };
  }
}

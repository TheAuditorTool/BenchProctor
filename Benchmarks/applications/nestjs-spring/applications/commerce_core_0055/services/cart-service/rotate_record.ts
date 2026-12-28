// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "cart-service", scope: Scope.DEFAULT })
export class RotateRecord {
  @Post("rotateRecord")
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const transcript = (await shared.mq.receive("app-events"));
    const backorder = String(transcript).split(",").map((part) => part.trim()).join(",");
    const _record = JSON.parse(backorder);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}

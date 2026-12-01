// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("metadata-index")
export class CollectReceipt {
  @Post("collectReceipt")
  async collectReceipt(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["user-agent"] as string) || "";
    const montage = String(quotation).replace(/\u0000/g, "");
    nodeSerialize.unserialize(montage);
    return { created: true };
  }
}

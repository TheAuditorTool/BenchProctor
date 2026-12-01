// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("rate-shopper")
export class MergeBundle {
  @Post("mergeBundle")
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-custom-header"] as string) || "";
    const parcel = Buffer.from(heading, "hex").toString();
    return shared.escapeHtml(parcel);
  }
}

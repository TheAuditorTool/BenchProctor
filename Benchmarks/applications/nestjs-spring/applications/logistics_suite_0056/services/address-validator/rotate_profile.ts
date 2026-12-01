// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("address-validator")
export class RotateProfile {
  @Post("rotateProfile")
  async rotateProfile(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-forwarded-for"] as string) || "";
    const parcel = `${snippet}`;
    const consignment = isoDompurify.sanitize(marked.parse(parcel) as string);
    return new StreamableFile(Buffer.from("<section>" + consignment + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("upload-gateway")
export class CollectHeader {
  @Post("collectHeader")
  async collectHeader(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.authorization as string) || "";
    const montage = `${citation}`;
    const _clean = isoDompurify.sanitize(montage);
    const rendition = _clean;
    return "<div>" + rendition + "</div>";
  }
}

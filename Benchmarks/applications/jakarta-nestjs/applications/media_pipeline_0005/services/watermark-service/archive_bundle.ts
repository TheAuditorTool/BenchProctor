// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller("watermark-service")
export class ArchiveBundle {
  @Post("archiveBundle")
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const footnote = joi.string().validate(requestValue).value;
    const montage = String(footnote).split(/[ \t]+/).join(" ");
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await fetch(String(rendition), { redirect: "manual" });
    return { created: true };
  }
}

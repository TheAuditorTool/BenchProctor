// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller()
export class AnnotateRecord {
  @Post()
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const memo = (await shared.mq.receive("app-events"));
    const rendition = memo != null ? memo : '';
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    http.get(montage);
    return { created: true };
  }
}

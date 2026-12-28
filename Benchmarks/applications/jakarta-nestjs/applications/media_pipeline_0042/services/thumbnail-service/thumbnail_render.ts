// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class RenderThumbnail {
  @Post("renderThumbnail")
  async renderThumbnail(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.media_payload || "";
    const preface = joi.string().validate(requestValue).value;
    http.get(preface);
    return { created: true };
  }
}

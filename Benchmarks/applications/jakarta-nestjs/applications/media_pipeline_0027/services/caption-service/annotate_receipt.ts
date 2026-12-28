// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";
import * as joi from "joi";

@Controller()
export class AnnotateReceipt {
  @Post()
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const montage: string = shared.passthrough(subject);
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    http.get(rendition);
    return { created: true };
  }
}

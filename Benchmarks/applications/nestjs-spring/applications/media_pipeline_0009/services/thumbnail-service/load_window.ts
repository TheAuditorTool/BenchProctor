// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class LoadWindow {
  @Post("loadWindow")
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
    const rendition = payload.value;
    nodeSerialize.unserialize(rendition);
    return { created: true };
  }
}

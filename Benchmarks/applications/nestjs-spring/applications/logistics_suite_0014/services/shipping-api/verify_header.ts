// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller("shipping-api")
export class VerifyHeader {
  @Post("verifyHeader")
  async verifyHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const parcel = String(transcript).split(",").map((part) => part.trim()).join(",");
    const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}

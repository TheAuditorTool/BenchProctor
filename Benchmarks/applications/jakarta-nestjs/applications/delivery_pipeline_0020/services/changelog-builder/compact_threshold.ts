// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class CompactThreshold {
  @Post("compactThreshold")
  async compactThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const formText = String(summary);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const notice = formData.payload;
    const _record = JSON.parse(notice);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}

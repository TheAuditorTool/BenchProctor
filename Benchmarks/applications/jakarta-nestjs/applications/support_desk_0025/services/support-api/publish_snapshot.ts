// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller("support-api")
export class PublishSnapshot {
  @Post("publishSnapshot")
  async publishSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const formText = String(heading);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const grievance = formData.payload;
    nodeSerialize.unserialize(grievance);
    return { created: true };
  }
}

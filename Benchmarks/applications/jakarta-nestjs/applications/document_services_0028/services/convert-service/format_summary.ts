// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class FormatSummary {
  @RequestMapping({ path: "convert-service/formatSummary", method: RequestMethod.POST })
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const note = joi.string().validate(requestValue).value;
    const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
    const addendum = payload.value;
    nodeSerialize.unserialize(addendum);
    return { created: true };
  }
}

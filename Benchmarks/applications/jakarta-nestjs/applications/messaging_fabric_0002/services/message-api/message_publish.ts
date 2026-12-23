// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("message-api")
export class PublishMessage {
  @RequestMapping({ path: "publishMessage", method: RequestMethod.POST })
  async publishMessage(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.messaging_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    fs.writeFileSync("/var/uploads/" + caption, "data");
    return { created: true };
  }
}

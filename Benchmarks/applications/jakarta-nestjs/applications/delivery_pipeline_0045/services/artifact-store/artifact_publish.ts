// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("artifact-store")
export class PublishArtifact {
  @RequestMapping({ path: "publishArtifact", method: RequestMethod.POST })
  async publishArtifact(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const subject = joi.string().validate(requestValue).value;
    http.get(subject);
    return { created: true };
  }
}

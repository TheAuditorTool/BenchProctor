// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class ComposeTemplate {
  @RequestMapping({ path: "template-service/composeTemplate", method: RequestMethod.POST })
  async composeTemplate(@Req() req: Request): Promise<unknown> {
    const preface = (await shared.mq.receive("app-events"));
    const bulletin = preface != null ? preface : '';
    await fetch("http://delivery-service:8080/DispatchDelivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}

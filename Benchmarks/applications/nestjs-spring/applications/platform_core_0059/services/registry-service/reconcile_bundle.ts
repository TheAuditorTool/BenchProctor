// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class ReconcileBundle {
  @RequestMapping({ path: "registry-service/reconcileBundle", method: RequestMethod.POST })
  async reconcileBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const handshake = summary != null ? summary : '';
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("archive-store")
export class CollectConversion {
  @RequestMapping({ path: "collectConversion", method: RequestMethod.POST })
  async collectConversion(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const dossier = String(note).split(/[ \t]+/).join(" ");
    childProcess.execFile("echo", [String(dossier)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

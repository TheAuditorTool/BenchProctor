// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("mandate-registry")
export class ArchiveWindow {
  @RequestMapping({ path: "archiveWindow", method: RequestMethod.POST })
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(remark));
    const remittance = chunks.join("");
    await fetch(String(remittance), { redirect: "manual" });
    return { created: true };
  }
}

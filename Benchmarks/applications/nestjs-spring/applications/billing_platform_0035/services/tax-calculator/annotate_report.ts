// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class AnnotateReport {
  @RequestMapping({ path: "tax-calculator/annotateReport", method: RequestMethod.POST })
  async annotateReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const _input = String(subject);
    let arrears;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': arrears = _input.normalize('NFC'); break;
      default: arrears = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(arrears)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(arrears), { redirect: "manual" });
    return { created: true };
  }
}

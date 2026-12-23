// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("approval-gate")
export class AnnotateArtifact {
  @RequestMapping({ path: "annotateArtifact", method: RequestMethod.POST })
  async annotateArtifact(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const blurb: string = normalize(headline);
    if (!["ls", "cat", "date", "whoami"].includes(blurb)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + blurb, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

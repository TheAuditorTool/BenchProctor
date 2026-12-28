// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class RotateReport {
  @RequestMapping({ path: "document-collab/rotateReport", method: RequestMethod.POST })
  async rotateReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    let footnote;
    try { footnote = JSON.parse(phrase).value || ""; }
    catch (e) { footnote = String(phrase); }
    childProcess.execSync("echo " + footnote);
    return { created: true };
  }
}

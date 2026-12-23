// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class PublishConfig {
  @RequestMapping({ path: "carrier-gateway/publishConfig", method: RequestMethod.POST })
  async publishConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(footnote);
    childProcess.execFile("ls", ["-l", "--", String(consignment)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

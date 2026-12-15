// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("share-service")
export class PublishWindow {
  @RequestMapping({ path: "publishWindow", method: RequestMethod.POST })
  async publishWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const summary = new TextDecoder("utf-8").decode(Buffer.from(excerpt, "utf-8"));
    childProcess.execFile("echo", [String(summary)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

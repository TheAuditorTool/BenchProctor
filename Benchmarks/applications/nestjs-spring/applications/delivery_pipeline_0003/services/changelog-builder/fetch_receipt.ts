// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class FetchReceipt {
  @Post("fetchReceipt")
  async fetchReceipt(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.referer as string) || "";
    const headline = `${caption}`;
    childProcess.exec("echo " + headline, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

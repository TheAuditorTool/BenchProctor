// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller()
export class SummarizeManifest {
  @RequestMapping({ path: "thumbnail-service/summarizeManifest", method: RequestMethod.POST })
  async summarizeManifest(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const montage = `${snippet}`;
    const rendition = "/var/app/data/" + path.basename(montage);
    fs.createReadStream(rendition).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

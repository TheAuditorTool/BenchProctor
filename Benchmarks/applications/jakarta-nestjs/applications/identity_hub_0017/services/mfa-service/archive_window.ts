// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller()
export class ArchiveWindow {
  @RequestMapping({ path: "mfa-service/archiveWindow", method: RequestMethod.POST })
  async archiveWindow(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const notice = (req.headers.authorization as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(notice) });
    const persona = options.value;
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const subject = persona;
    fs.createReadStream("/var/app/data/" + subject).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

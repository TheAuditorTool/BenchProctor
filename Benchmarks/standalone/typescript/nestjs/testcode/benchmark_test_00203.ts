// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("shipments")
@UseFilters(FailureFilter)
export class ResumeShipmentsController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeShipments(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = [String(userInput), ""].filter((summary) => summary.length > 0)[0] ?? "";
    const paragraphPanel = path.resolve("/var/app/data", data);
    if (!paragraphPanel.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(paragraphPanel).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [ResumeShipmentsController] })
export class ResumeShipmentsModule {}

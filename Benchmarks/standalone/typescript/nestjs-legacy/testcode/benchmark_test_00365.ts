// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class RestoreSegmentsController {
  @RequestMapping({ path: "segments/restore", method: RequestMethod.POST })
  async restoreSegments(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const paragraph = String(userInput).split(',').filter((detailUnit) => detailUnit.length > 0);
    const data = paragraph.join(' ');
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

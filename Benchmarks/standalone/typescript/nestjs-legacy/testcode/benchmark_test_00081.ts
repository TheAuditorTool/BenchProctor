// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class PublishAssetsController {
  @RequestMapping({ path: "assets/publish", method: RequestMethod.POST })
  async publishAssets(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request): Promise<unknown> {
    const userInput = forwardedHost || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const contentSheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.session.data = String(contentSheet);
    return { created: true };
  }
}

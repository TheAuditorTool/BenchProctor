// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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
export class HoldSegmentsController {
  @RequestMapping({ path: "segments/hold", method: RequestMethod.POST })
  async holdSegments(@Headers("authorization") auth: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ResumeDonationsController {
  @RequestMapping({ path: "donations/resume", method: RequestMethod.POST })
  async resumeDonations(@Req() req: Request, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    function collectStack(element: string): string { return element.normalize("NFC"); }
    const data: string = collectStack(userInput);
    res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    const tileExtent = String(themeQuery ?? "light");
    res.cookie("theme", tileExtent, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}
